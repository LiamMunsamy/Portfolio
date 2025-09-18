document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("globe-container");
    if (!container) return;

    // Scene & camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.z = 18;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    window.addEventListener("resize", () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Globe
    const globeGeometry = new THREE.SphereGeometry(7, 64, 64); // increase from 5 → 7
    const globeMaterial = new THREE.MeshBasicMaterial({
        color: 0xe63946,
        wireframe: true,
        transparent: true,
        opacity: 0.5
    });
    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    scene.add(globe);


    // Globe nodes (white points)

    const globeRadius = 7; // match the new globe size
    const nodeCount = 200;
    const nodesGeometry = new THREE.BufferGeometry();
    const nodePositions = [];

    for (let i = 0; i < nodeCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / nodeCount);
        const theta = Math.sqrt(nodeCount * Math.PI) * phi;
        const x = globeRadius * Math.cos(theta) * Math.sin(phi);
        const y = globeRadius * Math.sin(theta) * Math.sin(phi);
        const z = globeRadius * Math.cos(phi);
        nodePositions.push(x, y, z);
    }

    nodesGeometry.setAttribute("position", new THREE.Float32BufferAttribute(nodePositions, 3));
    const nodesMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.08 });
    const nodes = new THREE.Points(nodesGeometry, nodesMaterial);
    scene.add(nodes);

    // Ambient particles
    const particleCount = 500;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = [];
    for (let i = 0; i < particleCount; i++) {
        const r = 10 + Math.random() * 10;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        particlePositions.push(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
        );
    }
    particleGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(particlePositions, 3)
    );
   const particleMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.07, // slightly bigger
    transparent: true,
    opacity: 0.6
});

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Ambient light
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));

    // Language icons (sprites)
    const languages = [
        { name: "c-sharp", file: "/images/c-sharp.png" },
        { name: "java-script", file: "/images/java-script.png" },
        { name: "html", file: "/images/html.png" },
        { name: "css", file: "/images/css.png" }
    ];

    const loader = new THREE.TextureLoader();
    const skillGroup = new THREE.Group();

    languages.forEach((lang, i) => {
        loader.load(lang.file, texture => {
            const sprite = new THREE.Sprite(
                new THREE.SpriteMaterial({ map: texture, transparent: true })
            );
            sprite.scale.set(1.5, 1.5, 1.5);

            // Position icons around globe
            const angle = (i / languages.length) * Math.PI * 2;
            const radius = 9; // was 7, matches bigger globe
            sprite.position.set(
                radius * Math.cos(angle),
                0,
                radius * Math.sin(angle)
            );
            // Line connecting icon to globe center
            const points = [
                new THREE.Vector3(0, 0, 0),
                sprite.position.clone()  // endpoint at icon
            ];
            const line = new THREE.Line(
                new THREE.BufferGeometry().setFromPoints(points),
                new THREE.LineBasicMaterial({
                    color: 0xffffff,
                    opacity: 0.3,
                    transparent: true
                })
            );

            skillGroup.add(sprite);
            skillGroup.add(line);
        });
    });

    scene.add(skillGroup);

    // Animate
    function animate() {
        requestAnimationFrame(animate);

        // Rotate globe
        globe.rotation.y += 0.002;

        // Rotate nodes with globe
        nodes.rotation.y += 0.002;

        // Rotate skill icons with globe
        skillGroup.rotation.y += 0.002;

        // Animate particles for drifting effect
        particles.rotation.y += 0.0005;

        renderer.render(scene, camera);
    }

    animate();
});
