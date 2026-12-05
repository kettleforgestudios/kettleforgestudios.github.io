// Pocket 32 web player glue: the small API the page uses (see build.sh). Wraps Kernelcade's
// SkyEmu GBA bridge (kc_gba.h); the whole machine runs inside pocket32.wasm.
#include <stdlib.h>
#include <stdint.h>
#include "kc_gba.h"
static KcGba* g;
static int16_t audio[8192 * 2];
__attribute__((export_name("p32_alloc"))) void* p32_alloc(int n) { return malloc((size_t)n); }
__attribute__((export_name("p32_load"))) int p32_load(const uint8_t* rom, int n) {
    if (!g) g = kc_gba_create();
    return kc_gba_load(g, rom, (size_t)n) ? 1 : 0;
}
__attribute__((export_name("p32_reset"))) void p32_reset(void) { if (g) kc_gba_reset(g); }
__attribute__((export_name("p32_keys"))) void p32_keys(int k) { if (g) kc_gba_set_keys(g, (uint32_t)k); }
__attribute__((export_name("p32_frame"))) void p32_frame(void) { if (g) kc_gba_run_frame(g, 0, 0); }
__attribute__((export_name("p32_screen"))) const uint8_t* p32_screen(void) { return kc_gba_framebuffer(g); }
__attribute__((export_name("p32_audio"))) int16_t* p32_audio(void) { return audio; }
__attribute__((export_name("p32_drain"))) int p32_drain(void) { return g ? kc_gba_drain_audio(g, audio, 8192) : 0; }
__attribute__((export_name("p32_save_size"))) int p32_save_size(void) { return g ? (int)kc_gba_save_size(g) : 0; }
__attribute__((export_name("p32_save_data"))) const uint8_t* p32_save_data(void) { return kc_gba_save_data(g); }
__attribute__((export_name("p32_load_save"))) int p32_load_save(const uint8_t* d, int n) { return g && kc_gba_load_save(g, d, (size_t)n); }
