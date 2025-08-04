#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler;
uniform sampler2D uSampler2;

uniform float timeFactor;

void main() {
    vec4 panorama_color = texture2D(uSampler, vTextureCoord);

    // Movimentação horizontal das nuvens
    vec2 movingUV = vec2(mod(vTextureCoord.x + timeFactor * 0.01, 1.0), vTextureCoord.y);
    vec4 cloud_color = texture2D(uSampler2, movingUV);

    // Fator de altitude para controlar opacidade (só mostra nuvens acima de y = 0.5)
    float altitudeMask = smoothstep(0.2, 0.4, vTextureCoord.y);

    // Aplica alpha considerando o canal alpha da textura E a altura
    float cloudAlpha = cloud_color.a * altitudeMask;

    // Se tiver nuvem suficientemente densa, mistura, senão só mostra o céu
    if (cloud_color.r > 0.4) {
        gl_FragColor = mix(panorama_color, cloud_color, cloudAlpha);
    } else {
        gl_FragColor = panorama_color;
    }
}
