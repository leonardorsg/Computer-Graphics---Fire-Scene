#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;
uniform sampler2D uSampler;  
uniform sampler2D uSampler2; 
uniform float timeFactor;  

void main() {
    vec2 animatedCoord = vTextureCoord + vec2(timeFactor * 0.005, timeFactor * 0.005);

    vec4 color = texture2D(uSampler, animatedCoord);

    vec4 filter = texture2D(uSampler2, vTextureCoord + vec2(0.1, 0.1)); // Slightly offset the second texture

    gl_FragColor = color * vec4(filter.rgb, 1.0); // Example of blending the textures with the filter affecting the color
}
