precision mediump float;

uniform sampler2D uSampler;     // fire texture
uniform sampler2D uSampler2;    // distortion mask
uniform sampler2D uSampler3;
uniform float time;
uniform float distortionScale;
uniform float distortionSpeed;

varying vec2 vUV;

void main(void) {
    vec2 uv = vUV;

    // Add a horizontal wave that increases with height (uv.y)
    float wave = 0.03 * sin(10.0 * uv.y + time * 2.0);
    uv.x += wave * uv.y; // Only the top moves a lot

    // Distortion only increases with height (uv.y)
    float distortionStrength = distortionScale * uv.y;

    // Sample first distortion mask
    vec2 d1 = texture2D(uSampler2, vec2(uv.x, uv.y + time * distortionSpeed)).rg;
    d1 = (d1 - 0.5) * distortionStrength;

    // Sample second distortion mask with different offset/speed
    vec2 d2 = texture2D(uSampler3, vec2(uv.x + 0.5, uv.y + time * (distortionSpeed * 1.5))).rg;
    d2 = (d2 - 0.5) * (distortionStrength * 0.6);

    // Combine distortions
    vec2 combinedDistortion = d1 + d2;

    // Sample final fire color
    vec4 fireColor = texture2D(uSampler, uv + combinedDistortion);

    gl_FragColor = vec4(fireColor.rgb, fireColor.a);
}
