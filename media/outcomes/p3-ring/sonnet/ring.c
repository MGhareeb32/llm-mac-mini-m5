#include <assert.h>
#include <stddef.h>

#define RB_CAPACITY 256u

static float rb_data[RB_CAPACITY];
static size_t rb_head = 0;
static size_t rb_tail = 0;
static size_t rb_size = 0;

int rb_push(float value)
{
    if (rb_size == RB_CAPACITY) {
        return 0;
    }
    rb_data[rb_tail] = value;
    rb_tail = (rb_tail + 1u) % RB_CAPACITY;
    rb_size++;
    return 1;
}

int rb_pop(float *out)
{
    if (rb_size == 0) {
        return 0;
    }
    if (out != NULL) {
        *out = rb_data[rb_head];
    }
    rb_head = (rb_head + 1u) % RB_CAPACITY;
    rb_size--;
    return 1;
}

int rb_peek(float *out)
{
    if (rb_size == 0) {
        return 0;
    }
    if (out != NULL) {
        *out = rb_data[rb_head];
    }
    return 1;
}

size_t rb_count(void)
{
    return rb_size;
}

void rb_clear(void)
{
    rb_head = 0;
    rb_tail = 0;
    rb_size = 0;
}

int main(void)
{
    float v = -1.0f;
    size_t i;

    rb_clear();
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);
    assert(rb_peek(&v) == 0);
    assert(v == -1.0f);

    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_push((float)i) == 1);
        assert(rb_count() == i + 1u);
    }
    assert(rb_count() == RB_CAPACITY);

    assert(rb_push(999.0f) == 0);
    assert(rb_count() == RB_CAPACITY);
    assert(rb_peek(&v) == 1);
    assert(v == 0.0f);

    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_pop(&v) == 1);
        assert(v == (float)i);
    }
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);

    for (i = 0; i < 200; i++) {
        assert(rb_push((float)i) == 1);
    }
    for (i = 200; i < 500; i++) {
        assert(rb_push((float)i) == 1);
        assert(rb_pop(&v) == 1);
        assert(v == (float)(i - 200));
    }
    assert(rb_count() == 200);
    for (i = 300; i < 500; i++) {
        assert(rb_pop(&v) == 1);
        assert(v == (float)i);
    }
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);

    rb_clear();
    assert(rb_push(1.5f) == 1);
    assert(rb_push(2.5f) == 1);
    v = 0.0f;
    assert(rb_peek(&v) == 1);
    assert(v == 1.5f);
    v = 0.0f;
    assert(rb_peek(&v) == 1);
    assert(v == 1.5f);
    assert(rb_count() == 2);
    assert(rb_pop(&v) == 1);
    assert(v == 1.5f);
    assert(rb_count() == 1);
    assert(rb_peek(&v) == 1);
    assert(v == 2.5f);

    assert(rb_push(3.5f) == 1);
    rb_clear();
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);
    assert(rb_peek(&v) == 0);
    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_push((float)i) == 1);
    }
    assert(rb_push(0.0f) == 0);
    rb_clear();
    assert(rb_count() == 0);
    assert(rb_push(7.0f) == 1);
    assert(rb_pop(&v) == 1);
    assert(v == 7.0f);

    return 0;
}
