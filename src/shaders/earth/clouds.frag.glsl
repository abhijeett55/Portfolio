precision highp float;

uniform sampler2D uCloudMap;

uniform vec3 uSunDirection;
uniform vec3 uCameraPosition;

uniform float uTime;

varying vec3 vWorldPosition;
varying vec3 vWorldNormal;
varying vec2 vUv;


void main()
{
    vec3 N =
        normalize(
            vWorldNormal
        );


    vec3 V =
        normalize(
            uCameraPosition -
            vWorldPosition
        );


    vec3 L =
        normalize(
            uSunDirection
        );


    // --------------------------------------------------------
    // SLOW CLOUD MOVEMENT
    // --------------------------------------------------------

    vec2 uv =
        vUv;

    uv.x +=
        uTime *
        0.00075;


    // --------------------------------------------------------
    // CLOUD TEXTURE
    // --------------------------------------------------------

    float cloud =
        texture2D(
            uCloudMap,
            uv
        ).r;


    // --------------------------------------------------------
    // CLOUD THRESHOLD
    // --------------------------------------------------------

    float cloudMask =
        smoothstep(
            0.38,
            0.70,
            cloud
        );


    // --------------------------------------------------------
    // CLOUD LIGHTING
    // --------------------------------------------------------

    float sun =
        max(
            dot(
                N,
                L
            ),
            0.0
        );


    float view =
        max(
            dot(
                N,
                V
            ),
            0.0
        );


    // --------------------------------------------------------
    // SILVER LINING
    // --------------------------------------------------------

    float silver =
        pow(
            1.0 -
            view,
            3.0
        );


    // --------------------------------------------------------
    // CLOUD COLOR
    // --------------------------------------------------------

    vec3 cloudColor =
        vec3(
            0.92,
            0.95,
            1.0
        );


    cloudColor *=
        0.35 +
        sun *
        0.85;


    cloudColor +=
        silver *
        0.12;


    // --------------------------------------------------------
    // NIGHT SIDE CLOUD DARKENING
    // --------------------------------------------------------

    float night =
        smoothstep(
            -0.15,
            0.10,
            dot(
                N,
                L
            )
        );


    cloudColor *=
        mix(
            0.22,
            1.0,
            night
        );


    // --------------------------------------------------------
    // ALPHA
    // --------------------------------------------------------

    float alpha =
        cloudMask *
        0.65;


    // Reduce cloud visibility at extreme edge.

    float edge =
        pow(
            max(
                dot(
                    N,
                    V
                ),
                0.0
            ),
            0.35
        );


    alpha *=
        edge;


    if(alpha < 0.01)
        discard;


    gl_FragColor =
        vec4(
            cloudColor,
            alpha
        );
}