#include <stdio.h>
#include <assert.h>
#include <string.h>

#define CAPACITY 256

typedef struct {
    float data[CAPACITY];
    size_t head;
    size_t tail;
    size_t count;
} RingBuffer;

static RingBuffer rb;

void rb_clear(void) {
    rb.head = 0;
    rb.tail = 0;
    rb.count = 0;
}

size_t rb_count(void) {
    return rb.count;
}

int rb_push(float val) {
    if (rb.count == CAPACITY) {
        return 0;
    }
    rb.data[rb.tail] = val;
    rb.tail = (rb.tail + 1) % CAPACITY;
    rb.count++;
    return 1;
}

int rb_pop(float *out) {
    if (rb.count == 0) {
        return 0;
    }
    *out = rb.data[rb.head];
    rb.head = (rb.head + 1) % CAPACITY;
    rb.count--;
    return 1;
}

int rb_peek(float *out) {
    if (rb.count == 0) {
        return 0;
    }
    *out = rb.data[rb.head];
    return 1;
}

int main(void) {
    float val;
    float peek_val;
    int res;

    rb_clear();
    assert(rb_count() == 0);

    res = rb_pop(&val);
    assert(res == 0);

    for (size_t i = 0; i < CAPACITY; i++) {
        res = rb_push((float)i);
        assert(res == 1);
    }
    assert(rb_count() == CAPACITY);

    res = rb_push(0.0f);
    assert(res == 0);

    for (size_t i = 0; i < 300; i++) {
        res = rb_pop(&val);
        assert(res == 1);
        res = rb_push((float)(i + CAPACITY));
        assert(res == 1);
    }
    assert(rb_count() == CAPACITY);

    res = rb_peek(&peek_val);
    assert(res == 1);
    assert(rb_count() == CAPACITY);

    rb_clear();
    assert(rb_count() == 0);

    printf("All tests passed.\n");
    return 0;
}
