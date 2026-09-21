precision highp float;


uniform sampler2D uDayMap;
uniform sampler2D uNightMap;
uniform sampler2D uSpecularMap;
uniform sampler2D uLandOceanMap;
uniform sampler2D uTopographyMap;
uniform sampler2D uCloudMap;

uniform vec3 uSunDirection;
uniform vec3 uCameraPosition;

uniform float uTime;

uniform float uNightLightStrength;
uniform float uOceanSpecularStrength;
uniform float uCloudShadowStrength;


varying vec3 vWorldPosition;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vHeight;


// ============================================================
// CONSTANTS
// ============================================================

const float PI =
    3.14159265359;


// ============================================================
// LUMINANCE
// ============================================================

float getLuminance(vec3 color)
{
    return dot(color, vec3(0.2126, 0.7152, 0.0722));
}


// ============================================================
// CLOUD SHADOW
// ============================================================

float getCloudShadow(
    vec2 uv
)
{
    float cloud =
        texture2D(
            uCloudMap,
            uv
        ).r;

    cloud =
        smoothstep(
            0.35,
            0.75,
            cloud
        );

    return cloud;
}


// ============================================================
// MAIN
// ============================================================

void main()
{
    // --------------------------------------------------------
    // NORMAL
    // --------------------------------------------------------

    vec3 N =
        normalize(
            vWorldNormal
        );


    // --------------------------------------------------------
    // VIEW
    // --------------------------------------------------------

    vec3 V =
        normalize(
            uCameraPosition -
            vWorldPosition
        );


    // --------------------------------------------------------
    // SUN
    // --------------------------------------------------------

    vec3 L =
        normalize(
            uSunDirection
        );


    // --------------------------------------------------------
    // BASIC LIGHT
    // --------------------------------------------------------

    float NdotL =
        dot(
            N,
            L
        );


    float sunlight =
        max(
            NdotL,
            0.0
        );


    // --------------------------------------------------------
    // SOFT DAY / NIGHT TERMINATOR
    // --------------------------------------------------------

    float dayMask =
        smoothstep(
            -0.12,
            0.20,
            NdotL
        );


    float nightMask =
        1.0 -
        smoothstep(
            -0.30,
            0.08,
            NdotL
        );


    // --------------------------------------------------------
    // DAY COLOR
    // --------------------------------------------------------

    vec3 dayColor =
        texture2D(
            uDayMap,
            vUv
        ).rgb;


    // --------------------------------------------------------
    // NIGHT CITY LIGHTS
    // --------------------------------------------------------

    vec3 nightColor =
        texture2D(
            uNightMap,
            vUv
        ).rgb;


    // Prevent city lights from becoming visible
    // on the daylight side.

    vec3 cityLights =
        nightColor *
        nightMask *
        uNightLightStrength;


    // --------------------------------------------------------
    // CLOUD SHADOW
    // --------------------------------------------------------

    vec2 cloudUV =
        vUv +
        vec2(
            0.001,
            0.0
        );


    float cloud =
        getCloudShadow(
            cloudUV
        );


    float cloudShadow =
        mix(
            1.0,
            1.0 -
            cloud,
            uCloudShadowStrength
        );


    // --------------------------------------------------------
    // DIFFUSE
    // --------------------------------------------------------

    vec3 diffuse =
        dayColor *
        sunlight *
        cloudShadow;


    // --------------------------------------------------------
    // EARTH AMBIENT
    // --------------------------------------------------------

    vec3 ambient =
        dayColor *
        0.035;


    // --------------------------------------------------------
    // OCEAN / SPECULAR MAP
    // --------------------------------------------------------

    float oceanSpec =
        texture2D(
            uSpecularMap,
            vUv
        ).r;


    // Some maps are brighter over water.
    // Keep the response controlled.

    oceanSpec =
        smoothstep(
            0.05,
            0.8,
            oceanSpec
        );


    // --------------------------------------------------------
    // REFLECTION
    // --------------------------------------------------------

    vec3 reflected =
        reflect(
            -L,
            N
        );


    float specular =
        pow(
            max(
                dot(
                    reflected,
                    V
                ),
                0.0
            ),
            90.0
        );


    specular *=
        oceanSpec *
        sunlight *
        uOceanSpecularStrength;


    // --------------------------------------------------------
    // FRESNEL
    // --------------------------------------------------------

    float fresnel =
        1.0 -
        max(
            dot(
                N,
                V
            ),
            0.0
        );


    fresnel =
        pow(
            fresnel,
            4.0
        );


    // --------------------------------------------------------
    // BLUE EARTH RIM
    // --------------------------------------------------------

    vec3 blueRim =
        vec3(
            0.025,
            0.15,
            0.55
        ) *
        fresnel *
        0.45;


    // --------------------------------------------------------
    // SUNSET / TERMINATOR
    // --------------------------------------------------------

    float sunset =
        smoothstep(
            0.20,
            -0.12,
            NdotL
        );


    sunset *=
        smoothstep(
            0.0,
            0.75,
            sunlight +
            0.15
        );


    vec3 sunsetColor =
        vec3(
            1.0,
            0.17,
            0.025
        ) *
        sunset *
        0.10;


    // --------------------------------------------------------
    // ATMOSPHERIC LIGHT ON DAY SIDE
    // --------------------------------------------------------

    float atmosphereLight =
        pow(
            max(
                dot(
                    N,
                    L
                ),
                0.0
            ),
            2.0
        );


    vec3 atmosphericBlue =
        vec3(
            0.03,
            0.10,
            0.22
        ) *
        atmosphereLight *
        0.20;


    // --------------------------------------------------------
    // FINAL COLOR
    // --------------------------------------------------------

    vec3 color =
        diffuse +
        ambient +
        cityLights +
        vec3(specular) +
        blueRim +
        sunsetColor +
        atmosphericBlue;


    // --------------------------------------------------------
    // VERY DARK NIGHT SIDE
    // --------------------------------------------------------

    color *=
        mix(
            1.0,
            0.72,
            nightMask
        );


    // City lights restore night visibility.

    color +=
        cityLights *
        0.35;


    // --------------------------------------------------------
    // FILMIC TONEMAP
    // --------------------------------------------------------

    color =
        color /
        (
            color +
            vec3(1.0)
        );


    // --------------------------------------------------------
    // GAMMA
    // --------------------------------------------------------

    color =
        pow(
            color,
            vec3(
                1.0 / 2.2
            )
        );


    gl_FragColor =
        vec4(
            color,
            1.0
        );
}