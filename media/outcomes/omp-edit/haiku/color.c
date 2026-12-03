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
    float delta = b.hue_degrees - a.hue_degrees;
    delta -= 360.0f * floorf(delta / 360.0f + 0.5f);
    float hue = a.hue_degrees + delta * t;
    hue -= 360.0f * floorf(hue / 360.0f);
    if (hue >= 360.0f) {
        hue = 0.0f;
    }
    return (Oklch){
        .lightness = HMM_Lerp(a.lightness, t, b.lightness),
        .chroma = HMM_Lerp(a.chroma, t, b.chroma),
        .hue_degrees = hue,
    };
}

float color_srgb8_to_linear(uint8_t value) {
    float encoded = value / 255.0f;
    return encoded <= 0.04045f ? encoded / 12.92f : HMM_PowF((encoded + 0.055f) / 1.055f, 2.4f);
}

HMM_Vec4 color_linear_to_srgb(HMM_Vec3 linear) {
    return HMM_V4(color_linear_to_srgb8(linear.X) / 255.0f, color_linear_to_srgb8(linear.Y) / 255.0f, color_linear_to_srgb8(linear.Z) / 255.0f, 1.0f);
}
