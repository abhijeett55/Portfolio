import * as THREE from "three";
import { TEXTURE_PATH } from "../config/constants";

export function loadEarthTextures({ tiffLoader, textureLoader }, renderer) {
    const srgb = THREE.SRGBColorSpace;
    const linear = THREE.NoColorSpace;

    const prepare = (texture, colorSpace) => {
        texture.colorSpace = colorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        return texture;
    };

    return {
        earthColor: prepare(tiffLoader.load(TEXTURE_PATH + "earth_color_10K.tif"), srgb),
        clouds:     prepare(tiffLoader.load(TEXTURE_PATH + "earth_clouds_8K.tif"), linear),
        night:      prepare(tiffLoader.load(TEXTURE_PATH + "earth_nightlights_10K.tif"), srgb),
        specular:   prepare(tiffLoader.load(TEXTURE_PATH + "specular_map_8k.tif"), linear),
        landOcean:  prepare(textureLoader.load(TEXTURE_PATH + "earth_landocean_8K.png"), linear),
        topography: prepare(textureLoader.load(TEXTURE_PATH + "topography_10k.png"), linear),
    };
}