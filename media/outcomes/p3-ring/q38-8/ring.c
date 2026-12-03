#include <assert.h>
#include <math.h>

#define CAP 256

static float buf[CAP];
static unsigned head;
static unsigned tail;
static unsigned cnt;

static void clear(void) {
    head = 0;
    tail = 0;
    cnt = 0;
}

static unsigned count(void) {
    return cnt;
}

static int push(float v) {
    if (cnt == CAP) return 0;
    buf[tail] = v;
    tail = (tail + 1) % CAP;
    cnt++;
    return 1;
}

static int pop(float *out) {
    if (cnt == 0) return 0;
    *out = buf[head];
    head = (head + 1) % CAP;
    cnt--;
    return 1;
}

static int peek(float *out) {
    if (cnt == 0) return 0;
    *out = buf[head];
    return 1;
}

int main(void) {
    clear();
    float v;

    assert(pop(&v) == 0);
    assert(count() == 0);

    for (int i = 0; i < CAP; i++) {
        assert(push((float)i) == 1);
    }
    assert(count() == CAP);
    assert(push(999.0f) == 0);
    assert(count() == CAP);

    for (int i = 0; i < 300; i++) {
        assert(pop(&v) == 1);
        assert(push((float)(i + 1000)) == 1);
    }
    assert(count() == CAP);

    assert(peek(&v) == 1);
    assert(count() == CAP);
    assert(peek(&v) == 1);
    assert(count() == CAP);

    clear();
    assert(count() == 0);
    assert(pop(&v) == 0);
    assert(peek(&v) == 0);

    return 0;
}
