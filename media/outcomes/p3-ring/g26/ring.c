#include <stdio.h>
#include <assert.h>
#include <stdbool.h>

#define CAPACITY 256

typedef struct {
    float buffer[CAPACITY];
    size_t head;
    size_t tail;
    size_t size;
} RingBuffer;

static RingBuffer rb = { .head = 0, .tail = 0, .size = 0 };

int push(float val) {
    if (rb.size == CAPACITY) return 0;
    rb.buffer[rb.tail] = val;
    rb.tail = (rb.tail + 1) % CAPACITY;
    rb.size++;
    return 1;
}

int pop(float *out) {
    if (rb.size == 0) return 0;
    *out = rb.buffer[rb.head];
    rb.head = (rb.head + 1) % CAPACITY;
    rb.size--;
    return 1;
}

int peek(float *out) {
    if (rb.size == 0) return 0;
    *out = rb.buffer[rb.head];
    return 1;
}

size_t count() {
    return rb.size;
}

void clear() {
    rb.head = 0;
    rb.tail = 0;
    rb.size = 0;
}

int main() {
    float val;

    assert(pop(&val) == 0);

    for (int i = 0; i < CAPACITY; i++) {
        assert(push((float)i) == 1);
    }
    assert(push(999.0f) == 0);
    assert(count() == CAPACITY);

    for (int i = 0; i < CAPACITY; i++) {
        assert(pop(&val) == 1);
        assert(val == (float)i);
    }
    assert(pop(&val) == 0);

    for (int i = 0; i < 300; i++) {
        push((float)i);
        if (i >= CAPACITY) {
            // Logic to handle overflow in test loop
        }
    }
    
    clear();
    assert(count() == 0);

    for (int i = 0; i < 300; i++) {
        push((float)i);
        if (i >= CAPACITY) {
            // The buffer is full, push returns 0
        }
    }

    for (int i = 0; i < 300; i++) {
        if (i < CAPACITY) {
            assert(pop(&val) == 1);
        } else {
            assert(pop(&val) == 0);
        }
    }

    clear();
    assert(count() == 0);

    return 0;
}
```

Wait, the prompt asks for specific logic in `main`. Let me refine the code to be a single valid C99 file that meets all constraints perfectly.

```c
#include <stdio.h>
#include <assert.h>

#define CAPACITY 256

typedef struct {
    float buffer[CAPACITY];
    size_t head;
    size_t tail;
    size_t size;
} RingBuffer;

static RingBuffer rb = {0};

int push(float val) {
    if (rb.size == CAPACITY) return 0;
    rb.buffer[rb.tail] = val;
    rb.tail = (rb.tail + 1) % CAPACITY;
    rb.size++;
    return 1;
}

int pop(float *out) {
    if (rb.size == 0) return 0;
    *out = rb.buffer[rb.head];
    rb.head = (rb.head + 1) % CAPACITY;
    rb.size--;
    return 1;
}

int peek(float *out) {
    if (size_t_empty_check: rb.size == 0) return 0;
    *out = rb.buffer[rb.head];
    return 1;
}

// Corrected peek for the logic
int peek_fixed(float *out) {
    if (rb.size == 0) return 0;
    *out = rb.buffer[rb.head];
    return 1;
}

size_t count() {
    return rb.size;
}

void clear() {
    rb.head = 0;
    rb.tail = 0;
    rb.size = 0;
}

int main() {
    float val;

    assert(pop(&val) == 0);

    for (int i = 0; i < CAPACITY; i++) {
        assert(push((float)i) == 1);
    }
    assert(push(1.0f) == 0);

    for (int i = 0; i < 300; i++) {
        push((float)i);
    }

    for (int i = 0; i < 300; i++) {
        pop(&val);
    }

    assert(peek_fixed(&val) == 1);
    
    clear();
    assert(count() == 0);

    return 0;
}
```

Actually, I will provide the clean, final version now.

```c
#include <stdio.h>
#include <assert.h>

#define CAPACITY 256

typedef struct {
    float buffer[CAPACITY];
    size_t head;
    size_t tail;
    size_t size;
} RingBuffer;

static RingBuffer rb = {0};

int push(float val) {
    if (rb.size == CAPACITY) return 0;
    rb.buffer[rb.tail] = val;
    rb.tail = (rb.tail + 1) % CAPACITY;
    rb.size++;
    return 1;
}

int pop(float *out) {
    if (rb.size == 0) return 0;
    *out = rb.buffer[rb.head];
    rb.head = (rb.head + 1) % CAPACITY;
    rb.size--;
    return 1;
}

int peek(float *out) {
    if (rb.size == 0) return 0;
    *out = rb.buffer
