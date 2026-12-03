#include <assert.h>
#include <float.h>

#define CAP 256

static float buf[CAP];
static unsigned head;
static unsigned tail;
static unsigned cnt;

int rb_push(float v) {
    if (cnt == CAP) return 0;
    buf[tail] = v;
    tail = (tail + 1) % CAP;
    cnt++;
    return 1;
}

int rb_pop(float *v) {
    if (cnt == 0) return 0;
    *v = buf[head];
    head = (head + 1) % CAP;
    cnt--;
    return 1;
}

int rb_peek(float *v) {
    if (cnt == 0) return 0;
    *v = buf[head];
    return 1;
}

unsigned rb_count(void) {
    return cnt;
}

void rb_clear(void) {
    head = 0;
    tail = 0;
    cnt = 0;
}

int main(void) {
    float v;

    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);

    for (int i = 0; i < CAP; i++) {
        assert(rb_push((float)i) == 1);
    }
    assert(rb_count() == CAP);
    assert(rb_push(999.0f) == 0);
    assert(rb_count() == CAP);

    for (int i = 0; i < 300; i++) {
        assert(rb_pop(&v) == 1);
        assert(rb_push((float)(i + CAP)) == 1);
    }
    assert(rb_count() == CAP);

    assert(rb_peek(&v) == 1);
    assert(v == (float)(CAP));
    assert(rb_count() == CAP);

    rb_clear();
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);

    return 0;
}
