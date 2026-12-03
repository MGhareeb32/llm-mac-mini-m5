#include <stdio.h>
#include <assert.h>
#include <stddef.h>

#define RB_CAPACITY 256

typedef struct {
    float data[RB_CAPACITY];
    size_t head;
    size_t tail;
    size_t count;
} ring_buffer_t;

static ring_buffer_t rb;

static void rb_clear(ring_buffer_t *b)
{
    b->head = 0;
    b->tail = 0;
    b->count = 0;
}

static int rb_push(ring_buffer_t *b, float value)
{
    if (b->count == RB_CAPACITY) {
        return 0;
    }
    b->data[b->tail] = value;
    b->tail = (b->tail + 1) % RB_CAPACITY;
    b->count++;
    return 1;
}

static int rb_pop(ring_buffer_t *b, float *out)
{
    if (b->count == 0) {
        return 0;
    }
    *out = b->data[b->head];
    b->head = (b->head + 1) % RB_CAPACITY;
    b->count--;
    return 1;
}

static int rb_peek(const ring_buffer_t *b, float *out)
{
    if (b->count == 0) {
        return 0;
    }
    *out = b->data[b->head];
    return 1;
}

static size_t rb_count(const ring_buffer_t *b)
{
    return b->count;
}

int main(void)
{
    float v = 0.0f;
    size_t i;

    rb_clear(&rb);

    assert(rb_count(&rb) == 0);
    assert(rb_pop(&rb, &v) == 0);
    assert(rb_peek(&rb, &v) == 0);

    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_push(&rb, (float)i) == 1);
    }
    assert(rb_count(&rb) == RB_CAPACITY);

    assert(rb_push(&rb, 999.0f) == 0);
    assert(rb_count(&rb) == RB_CAPACITY);

    assert(rb_peek(&rb, &v) == 1);
    assert(v == 0.0f);
    assert(rb_count(&rb) == RB_CAPACITY);
    assert(rb_peek(&rb, &v) == 1);
    assert(v == 0.0f);

    rb_clear(&rb);
    assert(rb_count(&rb) == 0);
    assert(rb_pop(&rb, &v) == 0);

    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_push(&rb, (float)i) == 1);
    }
    for (i = 0; i < 100; i++) {
        assert(rb_pop(&rb, &v) == 1);
        assert(v == (float)i);
    }
    assert(rb_count(&rb) == RB_CAPACITY - 100);

    for (i = 0; i < 300; i++) {
        assert(rb_push(&rb, (float)(RB_CAPACITY + i)) == 1);
        assert(rb_pop(&rb, &v) == 1);
        assert(v == (float)(100 + i));
    }
    assert(rb_count(&rb) == RB_CAPACITY - 100);

    rb_clear(&rb);
    assert(rb_count(&rb) == 0);
    assert(rb_pop(&rb, &v) == 0);
    assert(rb_peek(&rb, &v) == 0);

    for (i = 0; i < 300; i++) {
        assert(rb_push(&rb, (float)i) == 1);
        assert(rb_pop(&rb, &v) == 1);
        assert(v == (float)i);
    }
    assert(rb_count(&rb) == 0);

    rb_clear(&rb);
    assert(rb_count(&rb) == 0);

    printf("all ring buffer tests passed\n");
    return 0;
}
