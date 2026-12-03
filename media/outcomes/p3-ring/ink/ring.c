#include <assert.h>
#include <stddef.h>

#define CAP 256

static float buf[CAP];
static size_t head = 0;
static size_t tail = 0;
static size_t count_ = 0;

static int push(float x) {
    if (count_ == CAP) return 0;
    buf[tail] = x;
    tail = (tail + 1) % CAP;
    count_++;
    return 1;
}

static int pop(float *out) {
    if (count_ == 0) return 0;
    *out = buf[head];
    head = (head + 1) % CAP;
    count_--;
    return 1;
}

static int peek(float *out) {
    if (count_ == 0) return 0;
    *out = buf[head];
    return 1;
}

static size_t count(void) {
    return count_;
}

static void clear(void) {
    head = 0;
    tail = 0;
    count_ = 0;
}

int main(void) {
    float v;
    int i;

    clear();
    assert(pop(&v) == 0);

    clear();
    for (i = 0; i < CAP; i++) {
        assert(push((float)i) == 1);
    }
    assert(count() == CAP);

    assert(push(1.0f) == 0);

    clear();
    for (i = 0; i < 300; i++) {
        assert(push((float)i) == 1);
        assert(pop(&v) == 1);
        assert(v == (float)i);
    }
    assert(count() == 0);

    clear();
    assert(push(1.5f) == 1);
    assert(push(2.5f) == 1);
    assert(peek(&v) == 1);
    assert(v == 1.5f);
    assert(count() == 2);
    assert(peek(&v) == 1);
    assert(v == 1.5f);
    assert(count() == 2);

    assert(push(3.5f) == 1);
    assert(push(4.5f) == 1);
    clear();
    assert(count() == 0);
    assert(pop(&v) == 0);

    return 0;
}
