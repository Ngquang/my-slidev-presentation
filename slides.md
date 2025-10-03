---
layout: center
highlighter: shiki
css: unocss
colorSchema: dark
transition: fade-out
title: Data Structures & Algorithms Cho Tester
lineNumbers: false
drawings:
  persist: false
mdc: true
clicks: 0
preload: false
glowSeed: 229
---

<style src="./style.css"></style>

<div translate-x--14>

<h1>
  Data Structures & Algorithms<br>Cơ Bản Với Python
</h1>

<div mt-4 opacity-80>
  Dành cho Test Automation & Odoo Development
</div>

</div>

<!--
Chào mọi người! Hôm nay chúng ta sẽ khám phá DSA một cách thân thiện và thực tế
-->

---
class: py-10
glowSeed: 100
---

# Nội Dung Hôm Nay

<span>Khám phá DSA với Python một cách thực tế</span>

<div mt-6 />

<div grid grid-cols-4 gap-3 h-75>

<v-clicks>

<div border="2 solid white/5" rounded-lg overflow-hidden bg="white/5" backdrop-blur-sm h-full>
  <div flex items-center bg="white/10" backdrop-blur px-3 py-2 rounded-md>
    <div i-carbon:idea text-yellow-300 text-sm mr-2 />
    <div font-semibold>
      Giới Thiệu DSA
    </div>
  </div>
  <div px-4 py-3>
    <div flex flex-col gap-3>
      <div>
        <div text-sm font-medium>Tại sao tester cần biết?</div>
        <div text-xs opacity-70>Tối ưu automation scripts</div>
      </div>
    </div>
  </div>
</div>

<div border="2 solid white/5" rounded-lg overflow-hidden bg="white/5" backdrop-blur-sm h-full>
  <div flex items-center bg="white/10" backdrop-blur px-3 py-2 rounded-md>
    <div i-carbon:data-table text-blue-300 text-sm mr-2 />
    <div font-semibold>
      Data Structures
    </div>
  </div>
  <div px-4 py-3>
    <div flex flex-col gap-2 text-xs>
      <div>• List & Tuple</div>
      <div>• Dictionary</div>
      <div>• Set</div>
    </div>
  </div>
</div>

<div border="2 solid white/5" rounded-lg overflow-hidden bg="white/5" backdrop-blur-sm h-full>
  <div flex items-center bg="white/10" backdrop-blur px-3 py-2 rounded-md>
    <div i-carbon:flow text-green-300 text-sm mr-2 />
    <div font-semibold>
      Algorithms
    </div>
  </div>
  <div px-4 py-3>
    <div flex flex-col gap-2 text-xs>
      <div>• Searching</div>
      <div>• Sorting</div>
      <div>• Complexity</div>
    </div>
  </div>
</div>

<div border="2 solid white/5" rounded-lg overflow-hidden bg="white/5" backdrop-blur-sm h-full>
  <div flex items-center bg="white/10" backdrop-blur px-3 py-2 rounded-md>
    <div i-carbon:application text-purple-300 text-sm mr-2 />
    <div font-semibold>
      Thực Tế
    </div>
  </div>
  <div px-4 py-3>
    <div flex flex-col gap-2 text-xs>
      <div>• Pytest</div>
      <div>• Odoo Testing</div>
      <div>• Best Practices</div>
    </div>
  </div>
</div>

</v-clicks>

</div>

<div v-click mt-6 flex justify-center>
  <div
    border="2 solid white/5" bg="white/5" backdrop-blur-sm
    rounded-lg px-6 py-3 flex items-center gap-3
  >
    <div i-carbon:lightbulb text-yellow-300 text-2xl />
    <span text-lg>DSA làm cho automation scripts nhanh hơn & dễ maintain</span>
  </div>
</div>

---
transition: slide-up
layout: default
---

# 🎯 DSA Là Gì?

<div class="grid grid-cols-2 gap-10 mt-10">

<div
  v-motion
  :initial="{ x: -80, opacity: 0 }"
  :enter="{ x: 0, opacity: 1, transition: { delay: 200, duration: 800, type: 'spring' } }"
  class="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-3xl p-8 border border-purple-300/20 hover:scale-105 transition-transform duration-300">

### 📊 Data Structures

<div class="text-sm mt-6 leading-relaxed space-y-3">

Cách <span class="text-purple-300 font-bold text-lg">tổ chức và lưu trữ</span> dữ liệu để dễ truy cập

<div class="mt-4 space-y-2">

- ✦ Lưu danh sách test cases
- ✦ Mock data cho Odoo
- ✦ Quản lý test results

</div>

</div>

</div>

<div
  v-motion
  :initial="{ x: 80, opacity: 0 }"
  :enter="{ x: 0, opacity: 1, transition: { delay: 400, duration: 800, type: 'spring' } }"
  class="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-3xl p-8 border border-blue-300/20 hover:scale-105 transition-transform duration-300">

### ⚡ Algorithms

<div class="text-sm mt-6 leading-relaxed space-y-3">

Các bước xử lý dữ liệu <span class="text-cyan-300 font-bold text-lg">thông minh & tiết kiệm</span>

<div class="mt-4 space-y-2">

- ✦ Tìm kiếm lỗi trong log
- ✦ Sắp xếp test results
- ✦ Validate data nhanh

</div>

</div>

</div>

</div>

<div
  v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1, transition: { delay: 800, duration: 600 } }"
  class="mt-8 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/10">

### 🎓 Python Hỗ Trợ Sẵn!

Không cần thư viện phức tạp - Python built-in DS siêu tiện cho automation!

</div>

---
transition: slide-left
layout: default
---

# 💡 Tại Sao Tester Cần DSA?

<div class="grid grid-cols-3 gap-8 mt-12">

<div v-click="1"
     v-motion
     :initial="{ scale: 0.5, opacity: 0, rotate: -10 }"
     :enter="{ scale: 1, opacity: 1, rotate: 0, transition: { delay: 200, duration: 600, type: 'spring', stiffness: 100 } }"
     class="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-sm rounded-3xl p-8 text-center border border-yellow-300/20 hover:shadow-2xl hover:scale-110 transition-all duration-300">
  <div class="text-6xl mb-6 animate-pulse">⚡</div>
  <h3 class="text-2xl font-bold mb-3 bg-gradient-to-r from-yellow-200 to-orange-300 bg-clip-text text-transparent">Tối ưu Scripts</h3>
  <p class="text-sm leading-relaxed">Xử lý data lớn mà không làm chậm automation</p>
</div>

<div v-click="2"
     v-motion
     :initial="{ scale: 0.5, opacity: 0, rotate: -10 }"
     :enter="{ scale: 1, opacity: 1, rotate: 0, transition: { delay: 400, duration: 600, type: 'spring', stiffness: 100 } }"
     class="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-3xl p-8 text-center border border-purple-300/20 hover:shadow-2xl hover:scale-110 transition-all duration-300">
  <div class="text-6xl mb-6 animate-bounce">🎯</div>
  <h3 class="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-200 to-pink-300 bg-clip-text text-transparent">Odoo Testing</h3>
  <p class="text-sm leading-relaxed">Query models, mock data, validate results nhanh hơn</p>
</div>

<div v-click="3"
     v-motion
     :initial="{ scale: 0.5, opacity: 0, rotate: -10 }"
     :enter="{ scale: 1, opacity: 1, rotate: 0, transition: { delay: 600, duration: 600, type: 'spring', stiffness: 100 } }"
     class="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-3xl p-8 text-center border border-green-300/20 hover:shadow-2xl hover:scale-110 transition-all duration-300">
  <div class="text-6xl mb-6 animate-pulse">🐛</div>
  <h3 class="text-2xl font-bold mb-3 bg-gradient-to-r from-green-200 to-emerald-300 bg-clip-text text-transparent">Debug Dễ Dàng</h3>
  <p class="text-sm leading-relaxed">Hiểu cách data "chạy" giúp fix bug nhanh</p>
</div>

</div>

<div v-click="4"
     v-motion
     :initial="{ y: 30, opacity: 0 }"
     :enter="{ y: 0, opacity: 1, transition: { delay: 1000 } }"
     class="mt-12 text-center text-2xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-orange-500/20 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
📈 <span class="bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent font-bold">Script nhanh hơn</span> = <span class="bg-gradient-to-r from-green-200 to-green-400 bg-clip-text text-transparent font-bold">Test suite hiệu quả hơn</span>
</div>

---
transition: fade
layout: center
class: text-center
---

<div v-motion
  :initial="{ scale: 0.8, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 800, type: 'spring' } }">

# 📦 Data Structures Cơ Bản

<div class="text-2xl mt-8 font-light">
  <span class="inline-block mx-3 text-purple-300 hover:scale-125 transition-transform">List</span>
  <span class="text-purple-400">•</span>
  <span class="inline-block mx-3 text-pink-300 hover:scale-125 transition-transform">Tuple</span>
  <span class="text-pink-400">•</span>
  <span class="inline-block mx-3 text-blue-300 hover:scale-125 transition-transform">Dictionary</span>
  <span class="text-blue-400">•</span>
  <span class="inline-block mx-3 text-cyan-300 hover:scale-125 transition-transform">Set</span>
</div>

</div>

---
transition: slide-left
---

# 📝 List & Tuple

<div class="grid grid-cols-2 gap-6 mt-6">

<div v-click="1" class="backdrop-blur-md bg-white/20 rounded-xl p-5">

### List - Mutable ✏️

<div class="text-sm mb-3">Có thể thay đổi, lưu thứ tự</div>

```python {1-5|6|all}
# Lưu test cases
test_cases = [
  'login_valid',
  'login_invalid',
  'logout'
]
test_cases.append('reset_password')

print(test_cases[0])  # 'login_valid'
print(len(test_cases))  # 4
```

<div class="text-xs mt-2 text-green-700 font-bold">
✅ Dùng cho test data động
</div>

</div>

<div v-click="2" class="backdrop-blur-md bg-white/20 rounded-xl p-5">

### Tuple - Immutable 🔒

<div class="text-sm mb-3">Không thay đổi, config cố định</div>

```python {1-4|5|6|all}
# Odoo config
odoo_config = (
  'localhost',
  8069,
  'admin'
)
print(odoo_config[1])  # 8069
# odoo_config[1] = 8070  # ❌ Lỗi!
```

<div class="text-xs mt-2 text-blue-700 font-bold">
✅ Dùng cho params cố định
</div>

</div>

</div>

---
transition: slide-up
---

# 🗂️ Dictionary - Key-Value Magic

<div v-click="1" class="backdrop-blur-md bg-white/20 rounded-2xl p-6 mt-6">

### Tra cứu nhanh O(1) ⚡

<div class="text-sm mb-4">Hoàn hảo cho map test params với expected results</div>

````md magic-move {lines: true}
```python
# Mock Odoo record
expected_results = {
  'user_id': 1,
  'status': 'active',
  'email': 'test@odoo.com'
}
```

```python
# Truy cập nhanh
print(expected_results['status'])
# Output: 'active'
```

```python
# Thêm key mới
expected_results['role'] = 'tester'

print(expected_results)
# {'user_id': 1, 'status': 'active',
#  'email': 'test@odoo.com', 'role': 'tester'}
```
````

</div>

<div v-click="4" class="mt-4 text-center">
<span class="text-2xl">💎</span> <span class="font-bold text-orange-700">Perfect cho Pytest assertions!</span>
</div>

---
transition: slide-left
---

# 🎯 Set - Unique Collection

<div v-click="1" class="backdrop-blur-md bg-white/20 rounded-2xl p-6 mt-6">

### Tự động loại duplicate, kiểm tra nhanh

```python {1-6|8|10|all}
# Validate unique users
user_emails = {
  'user1@test.com',
  'user2@test.com',
  'user1@test.com'  # Duplicate!
}

print(len(user_emails))  # Output: 2 ✨

user_emails.add('new_user@test.com')

# Check membership nhanh O(1)
print('user1@test.com' in user_emails)
# Output: True
```

</div>

<div v-click="2" class="grid grid-cols-2 gap-4 mt-6">

<div class="backdrop-blur-md bg-green-500/20 rounded-xl p-4">
<div class="font-bold text-green-800">✅ Use Cases</div>
<div class="text-sm mt-2">
• Validate no duplicates<br>
• Fast membership check<br>
• Remove duplicates from list
</div>
</div>

<div class="backdrop-blur-md bg-blue-500/20 rounded-xl p-4">
<div class="font-bold text-blue-800">💡 Pro Tip</div>
<div class="text-sm mt-2">
<code>set(my_list)</code> để loại duplicate nhanh!
</div>
</div>

</div>

---
transition: fade
layout: center
class: text-center
---

<div v-motion
  :initial="{ scale: 0.8, opacity: 0, rotate: -5 }"
  :enter="{ scale: 1, opacity: 1, rotate: 0, transition: { duration: 800, type: 'spring' } }">

# 🔍 Algorithms Cơ Bản

<div class="text-2xl mt-8 font-light">
  <span class="inline-block mx-4 text-blue-300 hover:scale-125 transition-transform">Searching</span>
  <span class="text-blue-400">•</span>
  <span class="inline-block mx-4 text-purple-300 hover:scale-125 transition-transform">Sorting</span>
  <span class="text-purple-400">•</span>
  <span class="inline-block mx-4 text-pink-300 hover:scale-125 transition-transform">Complexity</span>
</div>

</div>

---
transition: slide-up
---

# 🔎 Searching Algorithms

<div class="grid grid-cols-2 gap-6 mt-6">

<div v-click="1" class="backdrop-blur-md bg-white/20 rounded-xl p-5">

### Linear Search - O(n)

<div class="text-xs mb-3">Duyệt tuần tự, đơn giản</div>

```python {1-7|9|all}
def linear_search(item, data):
    for i in range(len(data)):
        if data[i] == item:
            return i
    return -1

test_results = ['pass', 'fail', 'pass']

print(linear_search('fail', test_results))
# Output: 1
```

<div class="text-xs mt-2">
⏱️ Chậm với data lớn
</div>

</div>

<div v-click="2" class="backdrop-blur-md bg-white/20 rounded-xl p-5">

### Binary Search - O(log n)

<div class="text-xs mb-3">Nhanh hơn, cần data sorted</div>

```python {1-11|13-14|all}
def binary_search(item, data):
    left, right = 0, len(data) - 1
    while left <= right:
        mid = (left + right) // 2
        if data[mid] == item:
            return mid
        elif data[mid] < item:
            left = mid + 1
        else:
            right = mid - 1
    return -1

sorted_users = [1, 3, 5, 7, 9]
print(binary_search(5, sorted_users))  # 2
```

<div class="text-xs mt-2 text-green-700 font-bold">
⚡ Siêu nhanh với data lớn!
</div>

</div>

</div>

---
transition: slide-left
---

# 🔄 Sorting Algorithms

<div class="backdrop-blur-md bg-white/20 rounded-2xl p-6 mt-6">

<div v-click="1">

### Python Built-in: `sorted()` - O(n log n) ⚡

```python {1-3|5|all}
# Sắp xếp test scores
unsorted_scores = [85, 92, 78, 95]

sorted_scores = sorted(unsorted_scores, reverse=True)
print(sorted_scores)  # [95, 92, 85, 78]
```

</div>

<div v-click="2" class="mt-6">

### Bubble Sort - O(n²) 🐌

<div class="text-sm mb-2 opacity-80">Chỉ để hiểu concept, không dùng thực tế</div>

```python {1-7|9|all}
def bubble_sort(data):
    n = len(data)
    for i in range(n):
        for j in range(0, n-i-1):
            if data[j] > data[j+1]:
                data[j], data[j+1] = data[j+1], data[j]
    return data

print(bubble_sort([64, 34, 25, 12]))  # [12, 25, 34, 64]
```

</div>

</div>

<div v-click="3" class="mt-6 text-center text-lg bg-yellow-500/20 rounded-xl p-3">
💡 <span class="font-bold">Luôn dùng</span> <code>sorted()</code> <span class="font-bold">trong production!</span>
</div>

---
transition: fade
---

# ⏱️ Time & Space Complexity

<div class="backdrop-blur-md bg-white/30 rounded-2xl p-6 mt-6">

### Big O Notation - Đo độ phức tạp

<div class="grid grid-cols-3 gap-4 mt-6">

<div v-click="1" class="bg-green-500/20 rounded-xl p-4">
<div class="text-3xl mb-2">O(1)</div>
<div class="font-bold">Constant</div>
<div class="text-sm mt-2">Dict lookup</div>
<div class="text-xs mt-1">⚡ Siêu nhanh</div>
</div>

<div v-click="2" class="bg-yellow-500/20 rounded-xl p-4">
<div class="text-3xl mb-2">O(n)</div>
<div class="font-bold">Linear</div>
<div class="text-sm mt-2">Linear search</div>
<div class="text-xs mt-1">✅ Chấp nhận được</div>
</div>

<div v-click="3" class="bg-blue-500/20 rounded-xl p-4">
<div class="text-3xl mb-2">O(n log n)</div>
<div class="font-bold">Linearithmic</div>
<div class="text-sm mt-2">Good sorting</div>
<div class="text-xs mt-1">👍 Hiệu quả</div>
</div>

</div>

<div v-click="4" class="mt-6 bg-red-500/20 rounded-xl p-4 text-center">
<div class="text-2xl mb-2">O(n²) - Quadratic</div>
<div class="text-sm">🐌 Chậm! Tránh với data lớn (1000+ test cases)</div>
  </div>

  </div>

<div v-click="5" class="mt-4 text-center text-lg">
📊 <span class="font-bold">Script test với 1000 cases:</span> O(n) OK, O(n²) sẽ LAG!
</div>

---
transition: slide-up
layout: center
class: text-center
---

<div v-motion
  :initial="{ y: -50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1, transition: { duration: 600 } }">

# ⚡ Ứng Dụng Thực Tế

<div class="text-2xl mt-8 bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent font-semibold">
Python Test Automation & Odoo
</div>

<div class="mt-6 text-lg opacity-70">
Áp dụng DSA vào công việc hàng ngày
</div>

</div>

---
transition: slide-left
---

# 🎯 Ví Dụ Thực Tế

<div class="backdrop-blur-md bg-white/20 rounded-2xl p-6 mt-4">

<div v-click="1">

### 1. Generate Test Scenarios - List Comprehension

```python
base_cases = ['valid', 'invalid']
inputs = ['email', 'password']

test_scenarios = [
  (case, inp)
  for case in base_cases
  for inp in inputs
]

print(test_scenarios)
# [('valid', 'email'), ('valid', 'password'),
#  ('invalid', 'email'), ('invalid', 'password')]
```

</div>

<div v-click="2" class="mt-6">

### 2. Mock Odoo Records - Dictionary

```python
mock_record = {
  'model': 'res.partner',
  'id': 123,
  'name': 'Test User'
}

# Trong pytest
assert mock_record['name'] == 'Test User'  ✅
```

</div>

</div>

---
transition: fade
---

# 🔧 Tích Hợp Với Testing Tools

<div class="grid grid-cols-2 gap-6 mt-6">

<div v-click="1" class="backdrop-blur-md bg-white/20 rounded-xl p-5">

### Pytest Parametrize

```python
import pytest

test_cases = [
  ('admin', 'pass'),
  ('user', 'fail'),
  ('guest', 'fail')
]

@pytest.mark.parametrize(
  "user,expected",
  test_cases
)
def test_login(user, expected):
    result = login(user)
    assert result == expected
```

</div>

<div v-click="2" class="backdrop-blur-md bg-white/20 rounded-xl p-5">

### Odoo Testing

```python
# Search Odoo records
records = env['res.users'].search([])

# Convert to dict for easy assert
user_dicts = [
  {
    'id': r.id,
    'name': r.name
  }
  for r in records
]

# Validate unique emails
emails = {r.email for r in records}
assert len(emails) == len(records)
```

</div>

</div>

<div v-click="3" class="mt-6 backdrop-blur-md bg-white/20 rounded-xl p-4 text-center">
💡 <span class="font-bold">DS đúng</span> = <span class="text-green-700 font-bold">Code clean</span> + <span class="text-blue-700 font-bold">Performance tốt</span>
</div>

---
transition: slide-up
---

# ✨ Best Practices

<div class="grid grid-cols-2 gap-6 mt-8">

<div v-click="1"
     v-motion
     :initial="{ x: -50, opacity: 0 }"
     :enter="{ x: 0, opacity: 1, transition: { delay: 200 } }"
     class="backdrop-blur-md bg-white/20 rounded-2xl p-6">

### 🎯 Chọn DS Phù Hợp

- **List** → Sequence data
- **Dict** → Fast lookup
- **Set** → Unique items
- **Tuple** → Immutable config

</div>

<div v-click="2"
     v-motion
     :initial="{ x: 50, opacity: 0 }"
     :enter="{ x: 0, opacity: 1, transition: { delay: 400 } }"
     class="backdrop-blur-md bg-white/20 rounded-2xl p-6">

### 🧹 Code Clean

- Dùng **list comprehension**
- Dùng **slicing** thay vì loop
- Tận dụng **built-in functions**
- Readable > Clever

</div>

</div>

<div v-click="3" class="mt-6 backdrop-blur-md bg-white/20 rounded-2xl p-6">

### ⚡ Performance

<div class="grid grid-cols-3 gap-4 mt-4 text-sm">

<div class="bg-green-500/20 rounded-lg p-3">
✅ <code>in</code> với set/dict<br>
<span class="text-xs">O(1) - Nhanh</span>
  </div>

<div class="bg-green-500/20 rounded-lg p-3">
✅ <code>sorted()</code> built-in<br>
<span class="text-xs">O(n log n) - Tối ưu</span>
</div>

<div class="bg-red-500/20 rounded-lg p-3">
❌ Nested loops với list lớn<br>
<span class="text-xs">O(n²) - Chậm!</span>
</div>

</div>

</div>

---
transition: fade
layout: center
class: text-center
---

<div v-motion
  :initial="{ scale: 0.5, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 800, type: 'spring', stiffness: 150 } }">

# 🎓 Bài Tập & Thực Hành

<div class="text-xl mt-6 opacity-80">
Coding time! 💻
</div>

</div>

---
transition: slide-left
---

# 💪 Bài Tập Nhanh

<div class="backdrop-blur-md bg-white/20 rounded-2xl p-6 mt-6">

### 📝 Nhiệm Vụ:

<div v-click="1" class="text-lg mt-4 mb-6">
Viết script dùng <span class="text-orange-700 font-bold">list + binary search</span> để tìm <code>'fail'</code> trong test results đã sorted
</div>

<div v-click="2">

```python
# Starter code
test_results = ['error', 'fail', 'pass', 'pass', 'skip']

# TODO:
# 1. Sort the list
sorted_results = sorted(test_results)

# 2. Implement binary_search function
def binary_search(item, data):
    # Your code here
    pass

# 3. Find index of 'fail'
index = binary_search('fail', sorted_results)
print(f"Found 'fail' at index: {index}")
```

</div>

</div>

<div v-click="3" class="mt-6 text-center text-lg">
💡 <span class="font-bold">Hint:</span> Nhớ sort trước khi binary search!
</div>

---
transition: slide-up
---

# 📚 Tài Liệu Tham Khảo

<div class="grid grid-cols-2 gap-6 mt-8">

<div v-click="1" class="backdrop-blur-md bg-white/20 rounded-xl p-6">

### 📖 Documentation

- [Python Data Structures](https://docs.python.org/3/tutorial/datastructures.html)
  <div class="text-sm opacity-80">Official Python docs</div>

- [Odoo Testing Guide](https://www.odoo.com/documentation)
  <div class="text-sm opacity-80">Search "testing"</div>

</div>

<div v-click="2" class="backdrop-blur-md bg-white/20 rounded-xl p-6">

### 📚 Sách Hay

- **"Automate the Boring Stuff"**
  <div class="text-sm opacity-80">Chapter 4-5: Lists & Dicts</div>

- **"Python for Testers"**
  <div class="text-sm opacity-80">Data handling tips</div>

</div>

</div>

<div v-click="3" class="mt-8 backdrop-blur-md bg-white/20 rounded-xl p-6">

### 🌐 Online Resources

<div class="grid grid-cols-3 gap-4 mt-4 text-sm">

<div>
🎮 <a href="https://leetcode.com" class="text-blue-600">LeetCode</a><br>
<span class="text-xs">Practice problems</span>
</div>

<div>
📺 <a href="https://www.youtube.com" class="text-red-600">Real Python</a><br>
<span class="text-xs">Video tutorials</span>
</div>

<div>
📝 <a href="https://realpython.com" class="text-green-600">Real Python</a><br>
<span class="text-xs">In-depth articles</span>
</div>

</div>

</div>

---
transition: fade
layout: end
class: text-center
---

<div v-motion
  :initial="{ scale: 0.5, y: 100, opacity: 0 }"
  :enter="{ scale: 1, y: 0, opacity: 1, transition: { duration: 1000, type: 'spring', stiffness: 80 } }">

# 🎉 Cảm Ơn Mọi Người!

</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1, transition: { delay: 400, duration: 800 } }"
  class="text-2xl mt-10">
🚀 DSA giúp script <span class="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent font-bold">nhanh hơn</span> & <span class="bg-gradient-to-r from-green-300 to-emerald-400 bg-clip-text text-transparent font-bold">dễ maintain</span>
</div>

<div v-motion
  :initial="{ scale: 0.8, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { delay: 800, duration: 600 } }"
  class="mt-16">

### 📬 Q&A Time!

<div class="text-lg mt-4 opacity-80">
Có thắc mắc gì không? Cứ thoải mái hỏi nhé! 😊
</div>

</div>

<div v-motion
  :initial="{ y: 30, opacity: 0 }"
  :enter="{ y: 0, opacity: 1, transition: { delay: 1200, duration: 600 } }"
  class="mt-12 grid grid-cols-3 gap-6 max-w-3xl mx-auto">

<div class="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-300/20 hover:scale-110 transition-transform">
<div class="text-3xl mb-2">💻</div>
<div class="font-semibold">Code samples</div>
<div class="text-xs mt-1 opacity-70">Available on request</div>
</div>

<div class="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl p-6 border border-blue-300/20 hover:scale-110 transition-transform">
<div class="text-3xl mb-2">📖</div>
<div class="font-semibold">Slide deck</div>
<div class="text-xs mt-1 opacity-70">Will share later</div>
</div>

<div class="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm rounded-2xl p-6 border border-orange-300/20 hover:scale-110 transition-transform">
<div class="text-3xl mb-2">🔥</div>
<div class="font-semibold">Next session?</div>
<div class="text-xs mt-1 opacity-70">Deep dive topics</div>
</div>

</div>

<div class="abs-br m-6 text-sm opacity-50">
Made with ❤️ using DTG-Dẹv
</div>
