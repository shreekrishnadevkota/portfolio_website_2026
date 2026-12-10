
import { useEffect, useRef } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 7500;
const SPHERE_RADIUS = 2.1;
const ROTATION_SPEED = 0.18;

const COLORS = {
  primary: "#97B2C3",
  secondary: "#6F91A8",
  accent: "#C1D4DE",
};

function createParticlePositions() {
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);

  const primary = new THREE.Color(COLORS.primary);
  const secondary = new THREE.Color(COLORS.secondary);
  const accent = new THREE.Color(COLORS.accent);
  const tempColor = new THREE.Color();

  const goldenRatio = (1 + Math.sqrt(5)) / 2;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const theta = (2 * Math.PI * i) / goldenRatio;
    const phi = Math.acos(
      1 - (2 * (i + 0.5)) / PARTICLE_COUNT
    );

    const x =
      SPHERE_RADIUS * Math.sin(phi) * Math.cos(theta);

    const y = SPHERE_RADIUS * Math.cos(phi);

    const z =
      SPHERE_RADIUS * Math.sin(phi) * Math.sin(theta);

    const index = i * 3;

    positions[index] = x;
    positions[index + 1] = y;
    positions[index + 2] = z;

    const normalizedY = (y / SPHERE_RADIUS + 1) * 0.5;

    tempColor.lerpColors(secondary, primary, normalizedY);

    if (Math.random() > 0.88) {
      tempColor.lerp(accent, 0.75);
    }

    colors[index] = tempColor.r;
    colors[index + 1] = tempColor.g;
    colors[index + 2] = tempColor.b;
  }

  return { positions, colors };
}

export default function ParticleSphere() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.z = 6.2;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    container.appendChild(renderer.domElement);

    // Particle geometry
    const { positions, colors } = createParticlePositions();

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3)
    );

    // Particle material
    const material = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);

    scene.add(particles);

    // Subtle inner wireframe
    const coreGeometry = new THREE.IcosahedronGeometry(2, 2);

    const coreMaterial = new THREE.MeshBasicMaterial({
      color: COLORS.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.045,
    });

    const core = new THREE.Mesh(coreGeometry, coreMaterial);

    scene.add(core);

    // Mouse interaction
    let isDragging = false;
    let previousX = 0;
    let previousY = 0;

    const onPointerDown = (event: PointerEvent) => {
      isDragging = true;
      previousX = event.clientX;
      previousY = event.clientY;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!isDragging) return;

      const deltaX = event.clientX - previousX;
      const deltaY = event.clientY - previousY;

      previousX = event.clientX;
      previousY = event.clientY;

      particles.rotation.y += deltaX * 0.003;
      particles.rotation.x += deltaY * 0.003;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();

      camera.position.z = THREE.MathUtils.clamp(
        camera.position.z + event.deltaY * 0.004,
        3,
        12
      );
    };

    const canvas = renderer.domElement;

    canvas.style.cursor = "grab";
    canvas.style.touchAction = "none";

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    canvas.addEventListener("wheel", onWheel, {
      passive: false,
    });

    // Responsive resizing
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    // Animation
    const clock = new THREE.Clock();

    let animationId = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.1);

      particles.rotation.y += delta * ROTATION_SPEED;
      core.rotation.y -= delta * ROTATION_SPEED * 0.5;
      core.rotation.z += delta * ROTATION_SPEED * 0.3;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);

      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);

      resizeObserver.disconnect();

      geometry.dispose();
      material.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      renderer.dispose();

      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
    />
  );
}
