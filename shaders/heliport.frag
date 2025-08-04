precision mediump float;

uniform sampler2D uSampler1; 
uniform sampler2D uSampler2;
uniform float uBlendFactor;

varying vec2 vTextureCoord;

void main(void) {
    vec4 tex1 = texture2D(uSampler1, vTextureCoord);
    vec4 tex2 = texture2D(uSampler2, vTextureCoord);
    gl_FragColor = mix(tex1, tex2, uBlendFactor);
}
