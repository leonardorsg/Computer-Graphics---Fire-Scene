#ifdef GL_ES
precision highp float;
#endif

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;     
uniform mat4 uPMatrix;       
uniform mat4 uNMatrix;       
uniform float timeFactor;    
uniform sampler2D waterMap; 

varying vec2 vTextureCoord;

void main() {
    vTextureCoord = aTextureCoord;

    vec3 animatedOffset = aVertexNormal * (0.1 * texture2D(waterMap, aTextureCoord + vec2(0.05 * timeFactor, 0.05 * timeFactor)).b);

    vec4 displacedPosition = vec4(aVertexPosition + animatedOffset, 1.0);
    gl_Position = uPMatrix * uMVMatrix * displacedPosition;
}
