precision highp float;

uniform vec3 uSunDirection;
uniform vec3 uCameraPosition;

varying vec3 vWorldPosition;
varying vec3 vWorldNormal;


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
            3.2
        );


    // --------------------------------------------------------
    // SUNLIGHT
    // --------------------------------------------------------

    float sun =
        max(
            dot(
                N,
                L
            ),
            0.0
        );


    // --------------------------------------------------------
    // BLUE RAYLEIGH-LIKE SCATTERING
    // --------------------------------------------------------

    vec3 blue =
        vec3(
            0.025,
            0.18,
            0.85
        );


    vec3 atmosphere =
        blue *
        fresnel *
        (
            0.35 +
            sun
        );


    // --------------------------------------------------------
    // SUNSET
    // --------------------------------------------------------

    float horizon =
        1.0 -
        abs(
            dot(
                N,
                L
            )
        );


    horizon =
        pow(
            horizon,
            5.0
        );


    float sunset =
        horizon *
        fresnel;


    vec3 sunsetColor =
        vec3(
            1.0,
            0.16,
            0.025
        ) *
        sunset *
        0.65;


    // --------------------------------------------------------
    // FINAL
    // --------------------------------------------------------

    vec3 color =
        atmosphere +
        sunsetColor;


    float alpha =
        fresnel *
        0.75;


    gl_FragColor =
        vec4(
            color,
            alpha
        );
}