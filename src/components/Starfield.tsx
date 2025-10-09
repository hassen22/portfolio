import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// A minimal, performant starfield using THREE.Points
export function Starfield() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 1000);
    camera.position.z = 200;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    // Create multiple star layers for parallax depth
    const starLayers = [
      { count: 1000, size: 1.2, color: 0xffffff, depth: 500 },
      { count: 600, size: 1.8, color: 0xffffff, depth: 350 },
      { count: 250, size: 2.4, color: 0xffffff, depth: 220 }
    ];

    const groups: THREE.Points[] = [];

    for (const layer of starLayers) {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(layer.count * 3);
      for (let i = 0; i < layer.count; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * layer.depth * 2; // x
        positions[i3 + 1] = (Math.random() - 0.5) * layer.depth * 2; // y
        positions[i3 + 2] = -Math.random() * layer.depth; // z (towards camera)
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: layer.color,
        size: layer.size,
        sizeAttenuation: true,
        depthWrite: false
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);
      groups.push(points);
    }

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    let animationFrame = 0;
    const animate = () => {
      animationFrame = requestAnimationFrame(animate);
      // Gentle drift for depth illusion
      groups.forEach((g, idx) => {
        g.rotation.y += 0.0007 + idx * 0.0003;
        g.rotation.x += 0.0002 + idx * 0.0001;
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', onResize);
      if (mount) {
        mount.removeChild(renderer.domElement);
      }
      scene.traverse((object: THREE.Object3D) => {
        if ((object as unknown as { isPoints?: boolean }).isPoints) {
          const pts = object as THREE.Points;
          (pts.geometry as THREE.BufferGeometry).dispose();
          (pts.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none" />
  );
}


