import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';

import {
    scene,
    controls,
    loadedMeshes,
    setupCamera
} from '../js/gal_3D.js';

// nome OBJ / cenário
const nomeExclu = 'treno_natal_2020';

// =========================================================
// CONFIGURAÇÕES DA CÂMERA
// =========================================================
const camPos = [1400, 400, 0];
const targetPos = [0, 300, 1];
const camFov = 50;
const camNear = 1;
const camFar = 2600;

// =========================================================
// CONFIGURAÇÕES DAS LUZES
// =========================================================
const ambientLightColor = 0xB1E1FF;
const directionalLightColor = 0xffffff;
const directionalLightIntensity = 1;
const directionalLightPos = [0, 100, 0];

// =========================================================
// CÂMERA
// =========================================================
const CameraExclu = new THREE.PerspectiveCamera( camFov, window.innerWidth / window.innerHeight, camNear, camFar);
CameraExclu.position.set( camPos[0], camPos[1], camPos[2]);
setupCamera(CameraExclu);
controls.target.set( targetPos[0], targetPos[1], targetPos[2]);


// =========================================================
// LUZES
// =========================================================
const ambientLight = new THREE.AmbientLight( ambientLightColor);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight( directionalLightColor, directionalLightIntensity);
directionalLight.position.set( directionalLightPos[0], directionalLightPos[1], directionalLightPos[2]).normalize();
scene.add(directionalLight);

// =========================================================
// RESET DA CÂMERA
// =========================================================
document.querySelector('#reset_but').addEventListener('click', () => { CameraExclu.position.set( camPos[0], camPos[1], camPos[2]); controls.target.set( targetPos[0], targetPos[1], targetPos[2]);
controls.update();});

// Carregar o OBJ com materiais
        const mtlLoader = new MTLLoader();
        mtlLoader.load( `imgs/${nomeExclu}.mtl`, ( mtl ) => {
          mtl.preload();
          const objLoader = new OBJLoader();
          objLoader.setMaterials( mtl );
          objLoader.load( `${nomeExclu}.obj`, ( root ) => {
            root.traverse((child) => {
              if (child.isMesh) {
                loadedMeshes.push(child);
                child.material.side = THREE.DoubleSide;
                root.position.set(0, 0, 180);
                envMap: scene.environment;

	//VIDRO
			if (child.material.name === 'xxx_vidros') {
    child.material = new THREE.MeshPhysicalMaterial({
        color: 0xdddddd,
        metalness: 0.2,
        roughness: 0.01,
        transmission: 1,
        thickness: 0.3,
        ior: 1.5,
        transparent: true,
        opacity: 1,
        envMap: scene.environment
    });

    child.material.side = THREE.DoubleSide;
}
  // crome
            if (child.material.name === 'tn2_luz_cone') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/degrade.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
            color: 0xeeeeee,
            emissive: 0xeeeeee,
            emissiveIntensity: 10,
            alphaMap: albta1,
            metalness: 0,
            roughness: 1, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
            transparent: true,
            opacity: 0.3,
          });
            child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pelos') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/degrade.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 0.8); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
            map: albta1,
            alphaMap: albta1,
            metalness: 1,
            roughness: 0.5, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// luz_pisca
            if (child.material.name === 'tn2_4_luz') {
      child.material = new THREE.MeshStandardMaterial({
            color: 0xeeeeee,
            emissive: 0xeeeeee,
            emissiveIntensity: 1,
            metalness: 0.1,
            roughness: 0.5, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
//VIDRO Azul 0xF5F5F6,
      if (child.material.name === 'tn2_casco') {
        const tLoada1 = new THREE.TextureLoader();
      const bumpt = tLoada1.load('./imgs/dissolve_circulos4.jpg');
      bumpt.mapping = THREE.EquirectangularReflectionMapping;
      bumpt.wrapS = THREE.RepeatWrapping;
      bumpt.wrapT = THREE.RepeatWrapping;
      bumpt.repeat.set(1, 1); // Reescalona a textura
      bumpt.offset.set(0, 0); // Reposiciona a textura
    child.material = new THREE.MeshPhysicalMaterial({
        color: 0xFF0000,
        bumpMap: bumpt,
        bumpScale: 1,
        metalness: 1,
        roughness: 0.1,
        envMap: scene.environment
    });

    child.material.side = THREE.DoubleSide;
}
    // luz_traseira
            if (child.material.name === 'tn2_ouro') {
			child.material = new THREE.MeshStandardMaterial({
            color: 0xF7E3A3,
            metalness: 1,
            roughness: 0.1, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
			child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_almofadas') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/Floral-Autocolante.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.1,
            roughness: 0.7, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_proximo') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/painel_superior_treno1.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(-1, -1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.1,
            roughness: 0.7, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_plastico_cinza') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0xC8C8C8,
            metalness: 1,
            roughness: 0.1, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_plastico_preto') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0x777777,
            metalness: 1,
            roughness: 0.1, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_saco') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/papel_natal2.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(-1, -1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_anel_branco') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0xeeeeee,
            metalness: 1,
            roughness: 0.5, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_azul') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/mandala_AI1__natal_azul9.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(-1, -1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_vermelho') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/papel_natal1.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(-1, -1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_multi') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/mandala_AI1__natal_amar7_2.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(-1, -1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_niveis') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/acel2_t2_2.png');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_verde') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/mandala_AI1__natal_verde7.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_verm_branco') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/mandala_AI1__natal_vermelha4.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_verm_amarelo1') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/bolas_amare5.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_verm_amarelo2') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/bolas_amare11.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_verm_amarelo2') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/bolas_amare11.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_mand2') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/mandala_AI1__natal_vermelha6_2.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_pres_amar_branco') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/mandala_AI1__natal_amar2.jpg');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_pres_verm_liso') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0xee0000,
            metalness: 1,
            roughness: 0.5, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_botoes_verdes') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0x00A800,
            metalness: 1,
            roughness: 0.5, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_botoes_amarelos') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0xBABA00,
            metalness: 1,
            roughness: 0.5, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_aceler') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/aceleracao3_com_ponteiro2.png');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// crome
            if (child.material.name === 'tn2_vel') {
      const tLoada1 = new THREE.TextureLoader();
      const albta1 = tLoada1.load('./imgs/velocimetro_ponteiro2.png');
      albta1.mapping = THREE.EquirectangularReflectionMapping;
      albta1.wrapS = THREE.RepeatWrapping;
      albta1.wrapT = THREE.RepeatWrapping;
      albta1.repeat.set(1, 1); // Reescalona a textura
      albta1.offset.set(0, 0); // Reposiciona a textura

      child.material = new THREE.MeshStandardMaterial({
      map: albta1,
            metalness: 0.5,
            roughness: 0.2, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_metal') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0xeeeeee,
            metalness: 1,
            roughness: 0.1, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_borracha') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0xaaaaaa,
            metalness: 1,
            roughness: 0.7, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// luz_traseira
            if (child.material.name === 'tn2_plastico_azul') {
            child.material = new THREE.MeshStandardMaterial({
            color: 0x0060B9,
            metalness: 1,
            roughness: 0.1, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
            child.material.side = THREE.DoubleSide;
}
// luz_pisca
            if (child.material.name === 'tn2_botao_verm') {
      child.material = new THREE.MeshStandardMaterial({
            color: 0xee0000,
            emissive: 0xee0000,
            emissiveIntensity: 1,
            metalness: 0.1,
            roughness: 0.5, // Ajuste conforme necessário
            envMap: scene.environment, // Use o mesmo ambiente HDR para reflexões
          });
      child.material.side = THREE.DoubleSide;
}

// SALVAR MATERIAL FINAL DO MODO BEAUTY
        child.userData.beautyMaterial = child.material;


		// fim dos mtls extras


							}
						});
						scene.add(root);
					});
				});


// Background HDR
        new RGBELoader()
    .setPath('bg_hdr/')
    .load(`hdr_${nomeExclu}_low.hdr`, function (lowResTexture) {
        lowResTexture.mapping = THREE.EquirectangularReflectionMapping;

        // Aplicar a versão de baixa resolução como background e environment
        scene.background = lowResTexture;
        scene.environment = lowResTexture;

        // Carregar a imagem HDR em alta resolução em segundo plano
        new RGBELoader()
            .setPath('bg_hdr/')
            .load(`hdr_${nomeExclu}_high.hdr`, function (highResTexture) {
                highResTexture.mapping = THREE.EquirectangularReflectionMapping;

                // Substituir a imagem de baixa resolução pela de alta qualidade
                scene.background = highResTexture;
                scene.environment = highResTexture;

                console.log('HDR de alta qualidade carregada e aplicada.');
            });
    });