#include <stdio.h>
#include <assert.h>
#include <stdbool.h>

typedef struct {
    float data[256];
    int head;
    int tail;
    int size;
} RingBuffer;

static RingBuffer rb = {0};

int rb_push(float val) {
    if (rb.size == 256) return 0;
    rb.data[rb.head] = val;
    rb.head = (rb.head + 1) % 256;
    rb.size++;
    return 1;
}

int rb_pop(float *val) {
    if (rb.size == 0) return 0;
    *val = rb.data[rb.tail];
    rb.tail = (rb.tail + 1) % 256;
    rb.size--;
    return 1;
}

int rb_peek(float *val) {
    if (rb.size == 0) return 0;
    *val = rb.data[rb.tail];
    return 1;
}

int rb_count() {
    return rb.size;
}

void rb_clear() {
    rb.head = 0;
    rb.tail = 0;
    rb.size = 0;
}

int main() {
    float v;
    assert(rb_pop(&v) == 0);

    for (int i = 0; i < 256; i++) {
        assert(rb_push((float)i) == 1);
    }
    assert(rb_count() == 256);
    assert(rb_push(1.0f) == 0);

    for (int i = 0; i < 256; i++) {
        assert(rb_pop(&v) == 1);
        assert(v == (float)i);
    }

    for (int i = 0; i < 300; i++) {
        rb_push((float)i);
        rb_pop(&v);
    }
    assert(rb_count() == 0);

    rb_push(10.0f);
    assert(rb_peek(&v) == 1);
    assert(v == 10.0f);
    assert(rb_count() == 1);

    rb_clear();
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);

    return 0;
}
