#include <assert.h>
#include <stddef.h>

#define RB_CAPACITY 256

static float rb_data[RB_CAPACITY];
static size_t rb_head;
static size_t rb_tail;
static size_t rb_size;

int rb_push(float value)
{
    if (rb_size == RB_CAPACITY) {
        return 0;
    }
    rb_data[rb_tail] = value;
    rb_tail = (rb_tail + 1) % RB_CAPACITY;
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
    rb_head = (rb_head + 1) % RB_CAPACITY;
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
    int i;

    rb_clear();
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);
    assert(v == -1.0f);
    assert(rb_peek(&v) == 0);

    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_push((float)i) == 1);
        assert(rb_count() == (size_t)(i + 1));
    }
    assert(rb_count() == RB_CAPACITY);

    assert(rb_push(999.0f) == 0);
    assert(rb_count() == RB_CAPACITY);

    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_pop(&v) == 1);
        assert(v == (float)i);
    }
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);

    rb_clear();
    for (i = 0; i < 100; i++) {
        assert(rb_push((float)i) == 1);
    }
    for (i = 0; i < 300; i++) {
        assert(rb_push((float)(i + 100)) == 1);
        assert(rb_pop(&v) == 1);
        assert(v == (float)i);
        assert(rb_count() == 100);
    }
    for (i = 300; i < 400; i++) {
        assert(rb_pop(&v) == 1);
        assert(v == (float)i);
    }
    assert(rb_count() == 0);

    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_push((float)(i * 2)) == 1);
    }
    assert(rb_push(1.0f) == 0);
    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_pop(&v) == 1);
        assert(v == (float)(i * 2));
    }
    assert(rb_pop(&v) == 0);

    assert(rb_push(3.5f) == 1);
    assert(rb_push(4.5f) == 1);
    assert(rb_peek(&v) == 1);
    assert(v == 3.5f);
    assert(rb_count() == 2);
    assert(rb_peek(&v) == 1);
    assert(v == 3.5f);
    assert(rb_count() == 2);
    assert(rb_pop(&v) == 1);
    assert(v == 3.5f);
    assert(rb_peek(&v) == 1);
    assert(v == 4.5f);
    assert(rb_count() == 1);

    for (i = 0; i < 50; i++) {
        assert(rb_push((float)i) == 1);
    }
    assert(rb_count() == 51);
    rb_clear();
    assert(rb_count() == 0);
    assert(rb_pop(&v) == 0);
    assert(rb_peek(&v) == 0);
    for (i = 0; i < RB_CAPACITY; i++) {
        assert(rb_push((float)i) == 1);
    }
    assert(rb_push(0.0f) == 0);
    assert(rb_peek(&v) == 1);
    assert(v == 0.0f);

    return 0;
}
