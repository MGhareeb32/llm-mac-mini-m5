#include "color.h"

HMM_Vec3 color_oklch_to_linear(Oklch color) {
    float hue = HMM_AngleDeg(color.hue_degrees);
    float a = color.chroma * HMM_CosF(hue);
    float b = color.chroma * HMM_SinF(hue);
    float l = color.lightness + 0.3963377774f * a + 0.2158037573f * b;
    float m = color.lightness - 0.1055613458f * a - 0.0638541728f * b;
    float s = color.lightness - 0.0894841775f * a - 1.2914855480f * b;
    l = l * l * l;
    m = m * m * m;
    s = s * s * s;
    return HMM_V3(
        HMM_Clamp(0.0f, 4.0767416621f * l - 3.3077115913f * m + 0.2309699292f * s, 1.0f),
        HMM_Clamp(0.0f, -1.2684380046f * l + 2.6097574011f * m - 0.3413193965f * s, 1.0f),
        HMM_Clamp(0.0f, -0.0041960863f * l - 0.7034186147f * m + 1.7076147010f * s, 1.0f));
}

uint8_t color_linear_to_srgb8(float value) {
    float encoded = value <= 0.0031308f ? 12.92f * value : 1.055f * HMM_PowF(value, 1.0f / 2.4f) - 0.055f;
    return (uint8_t)(HMM_Clamp(0.0f, encoded, 1.0f) * 255.0f + 0.5f);
}

Oklch color_oklch_mix(Oklch a, Oklch b, float t) {
    float l = a.lightness + (b.lightness - a.lightness) * t;
    float c = a.chroma + (b.chroma - a.chroma) * t;
    float ha = HMM_AngleDeg(a.hue_degrees);
    float hb = HMM_AngleDeg(b.hue_degrees);
    float dh = hb - ha;
    while (dh < -180.0f) dh += 360.0f;
    while (dh >= 180.0f) dh -= 360.0f;
    float h = ha + dh * t;
    h = HMM_AngleDeg(h);
    return (Oklch){l, c, h};
}

uint8_t color_srgb8_to_linear(uint8_t value) {
    float s = value / 255.0f;
    float linear = s <= 0.04045f ? s / 12.92f : HMM_PowF((s + 0.055f) / 1.055f, 2.4f);
    return (uint8_t)(HMM_Clamp(0.0f, linear, 1.0f) * 255.0f + 0.5f);
}

HMM_Vec4 color_linear_to_srgb(HMM_Vec3 linear) {
