precision mediump float;

attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float time;

varying vec2 vUV;

void main(void) {
    vec3 pos = aVertexPosition;
    vUV = aTextureCoord;
    float t = time / 10.0;

    float y = clamp(pos.y, 0.0, 1.0); // Normalize height of triangle (base to tip)

    // Elliptical movement using sin and cos for smooth, circular flame motion
    float waveAngle = t * 3.0 + y * 10.0;
    float radius = 0.2 * pow(y, 2.0);  // More motion at the top

    pos.x += radius * sin(waveAngle);
    pos.z += radius * cos(waveAngle);

    // Optional: slight vertical breathing
    pos.y += 0.03 * sin(t * 4.0 + y * 5.0) * y;

    gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
}
