#include <stdio.h>
#include <assert.h>

#define CAPACITY 256

static float buffer[CAPACITY];
static size_t head = 0;
static size_t tail = 0;
static size_t count = 0;

int push(float val) {
    if (count == CAPACITY) return 0;
    buffer[tail] = val;
    tail = (tail + 1) % CAPACITY;
    count++;
    return 1;
}

int pop(float *val) {
    if (count == 0) return 0;
    *val = buffer[head];
    head = (head + 1) % CAPACITY;
    count--;
    return 1;
}

int peek(float *val) {
    if (count == 0) return 0;
    *val = buffer[head];
    return 1;
}

size_t get_count(void) {
    return count;
}

void clear(void) {
    head = 0;
    tail = 0;
    count = 0;
}

int main(void) {
    float val;
    
    assert(pop(&val) == 0);
    
    for (size_t i = 0; i < CAPACITY; i++) {
        assert(push((float)i) == 1);
    }
    
    assert(push(999.0f) == 0);
    
    for (size_t i = 0; i < 300; i++) {
        if (i < CAPACITY) {
            assert(pop(&val) == 1);
            assert(val == (float)i);
        } else {
            size_t idx = (i - CAPACITY) % CAPACITY;
            assert(pop(&val) == 1);
            assert(val == (float)idx);
        }
        assert(push((float)(CAPACITY + i)) == 1);
    }
    
    assert(peek(&val) == 1);
    assert(val == buffer[head]);
    assert(get_count() == CAPACITY);
    
    clear();
    assert(get_count() == 0);
    assert(pop(&val) == 0);
    
    return 0;
}
