### Nội Dung Buổi Giới Thiệu: Data Structures & Algorithms (DSA) Cơ Bản Với Python Cho Tester

**Hướng dẫn sử dụng nội dung này:** Đây là script chi tiết cho buổi học. Bạn có thể dùng làm slide notes hoặc script nói, với demo code trên Jupyter Notebook/Colab. Giữ giọng điệu thân thiện, gần gũi với tester.

---

#### 1. Giới Thiệu
**Mở đầu:**
Chào mọi người! Hôm nay mình sẽ giới thiệu ngắn gọn về **Data Structures & Algorithms (DSA)** với Python. Đây là những "công cụ cơ bản" để làm việc với dữ liệu hiệu quả hơn, đặc biệt hữu ích cho tester như chúng ta khi viết automation script.

**DSA là gì?**
- **Data Structures (DS):** Cách tổ chức và lưu trữ dữ liệu để dễ truy cập/manipulate. Ví dụ: Lưu danh sách test cases.
- **Algorithms (Algo):** Các bước xử lý dữ liệu một cách thông minh, tiết kiệm thời gian. Ví dụ: Tìm kiếm lỗi nhanh trong log.
Python hỗ trợ sẵn các DS built-in, không cần thư viện phức tạp – siêu tiện cho automation!

**Tại sao tester cần DSA?**
- Tối ưu test cases: Xử lý dữ liệu lớn mà không làm script chậm.
- Trong Odoo: Query models, mock data, validate results nhanh hơn (ví dụ: loop qua records mà không lag).
- Debug dễ dàng: Hiểu cách dữ liệu "chạy" giúp fix bug automation nhanh.

**Tổng quan:**
Hôm nay cover DS cơ bản, Algo đơn giản, và ứng dụng thực tế. Không lý thuyết suông, chỉ ví dụ code gần gũi.

*(Demo nhanh: Mở Notebook, import nothing – Python sẵn sàng!)*

---

#### 2. Data Structures Cơ Bản
**Mục tiêu:** Hiểu cách dùng DS để lưu trữ test data. Tập trung 4 loại chính: List, Tuple, Dict, Set.

**List & Tuple:**
- **List:** Mutable (có thể thay đổi), lưu thứ tự. Lý tưởng cho test data động.
  Ví dụ: Lưu list test cases.
  ```python:disable-run
  test_cases = ['login_valid', 'login_invalid', 'logout']  # Tạo list
  test_cases.append('reset_password')  # Thêm item
  print(test_cases[0])  # Output: 'login_valid' (truy cập index)
  print(len(test_cases))  # Output: 4 (độ dài)
  ```
- **Tuple:** Immutable (không thay đổi), dùng cho config cố định.
  Ví dụ: Tuple params cho Odoo env.
  ```python
  odoo_config = ('localhost', 8069, 'admin')  # Tạo tuple
  print(odoo_config[1])  # Output: 8069
  # odoo_config[1] = 8070  # Lỗi! Không mutable
  ```

**Dictionary:**
- Key-value pairs, tra cứu nhanh O(1). Hoàn hảo cho map test params với expected results.
  Ví dụ: Mock Odoo record.
  ```python
  expected_results = {'user_id': 1, 'status': 'active', 'email': 'test@odoo.com'}
  print(expected_results['status'])  # Output: 'active'
  expected_results['role'] = 'tester'  # Thêm key
  print(expected_results)  # Output: {'user_id': 1, 'status': 'active', 'email': 'test@odoo.com', 'role': 'tester'}
  ```

**Set:**
- Tập hợp unique, tự động loại duplicate. Dùng validate data không lặp.
  Ví dụ: Kiểm tra unique users trong test.
  ```python
  user_emails = {'user1@test.com', 'user2@test.com', 'user1@test.com'}  # Tạo set
  print(len(user_emails))  # Output: 2 (tự unique)
  user_emails.add('new_user@test.com')  # Thêm
  print('user1@test.com' in user_emails)  # Output: True (check membership nhanh)
  ```

**Demo & Q&A ngắn:**
Chạy code trên Notebook. Hỏi: "Ai từng dùng list trong script? Dict thì sao?"

---

#### 3. Algorithms Cơ Bản
**Mục tiêu:** Học cách tìm kiếm/sắp xếp dữ liệu để test hiệu quả. Giới thiệu Big O đơn giản.

**Searching:**
- **Linear Search:** Duyệt tuần tự, đơn giản nhưng chậm với data lớn O(n).
  Ví dụ: Tìm test case failed.
  ```python
  test_results = ['pass', 'fail', 'pass', 'error']
  def linear_search(item, data):
      for i in range(len(data)):
          if data[i] == item:
              return i  # Trả index
      return -1  # Không tìm thấy
  print(linear_search('fail', test_results))  # Output: 1
  ```
- **Binary Search:** Nhanh hơn O(log n), cần data sorted. Dùng khi test data lớn.
  Ví dụ: Tìm user ID trong sorted list.
  ```python
  sorted_users = [1, 3, 5, 7, 9]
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
  print(binary_search(5, sorted_users))  # Output: 2
  ```

**Sorting:**
- Python built-in `sorted()` siêu nhanh O(n log n). Dùng sắp xếp test data trước assert.
  Ví dụ: Sắp xếp results để so sánh.
  ```python
  unsorted_scores = [85, 92, 78, 95]
  sorted_scores = sorted(unsorted_scores, reverse=True)  # Descending
  print(sorted_scores)  # Output: [95, 92, 85, 78]
  ```
- Simple algo như Bubble Sort (O(n²), chỉ demo ý tưởng, không dùng thực tế).
  ```python
  def bubble_sort(data):
      n = len(data)
      for i in range(n):
          for j in range(0, n-i-1):
              if data[j] > data[j+1]:
                  data[j], data[j+1] = data[j+1], data[j]
      return data
  print(bubble_sort([64, 34, 25, 12]))  # Output: [12, 25, 34, 64]
  ```

**Time/Space Complexity:**
- Big O: Đo độ phức tạp (thời gian/space).
  - O(1): Constant (dict lookup).
  - O(n): Linear (linear search).
  - O(n log n): Sorting tốt.
Tại sao quan trọng? Script test với 1000 cases: O(n) ok, O(n²) sẽ chậm – tránh lag khi run suite lớn trong Odoo.

**Demo:** Chạy code, so sánh thời gian với `timeit` nếu có (giữ ngắn).

---

#### 4. Ứng Dụng Trong Test Automation Python & Odoo
**Mục tiêu:** Kết nối DSA với công việc thực tế.

**Ví dụ thực tế:**
- **Generate test scenarios:** Dùng list comprehension.
  ```python
  base_cases = ['valid', 'invalid']
  inputs = ['email', 'password']
  test_scenarios = [(case, inp) for case in base_cases for inp in inputs]
  print(test_scenarios)  # Output: [('valid', 'email'), ('valid', 'password'), ('invalid', 'email'), ('invalid', 'password')]
  ```
- **Mock Odoo records với Dict:**
  ```python
  mock_record = {'model': 'res.partner', 'id': 123, 'name': 'Test User'}
  # Trong pytest: assert mock_record['name'] == 'Test User'
  ```
- **Validate unique data với Set:** Kiểm tra no duplicates in Odoo query results.

**Tích hợp tools:**
- **Pytest/Unittest:** Loop qua dict/list cho parametrized tests.
  Ví dụ: `@pytest.mark.parametrize("case", test_cases)` với list.
- **Odoo testing:** Dùng DS xử lý `env['model'].search()` results (list records → dict cho easy assert).
  ```python
  # Giả sử records = env['res.users'].search([])
  user_dicts = [{r.id: r.name for r in records}]  # Convert to dict
  ```

**Best practices:**
- Chọn DS phù hợp: List cho sequence, Dict cho lookup.
- Giữ code clean: Sử dụng slicing/comprehension để readable.
- Test DSA trong script: Luôn check complexity nếu data lớn.

**Q&A ngắn:** "Ai có ví dụ từ project Odoo?"

---

#### 5. Kết Thúc & Thực Hành
**Tóm tắt:**
Hôm nay chúng ta cover DS (List/Dict/Set/Tuple), Algo (Search/Sort), và ứng dụng cho automation Python/Odoo. Nhớ: DSA giúp script nhanh, dễ maintain!

**Bài tập nhanh:**
- Nhiệm vụ: Viết script dùng list + binary search để tìm 'fail' trong test_results sorted. (Chia sẻ code mẫu nếu cần).
  ```python
  # Mẫu: sorted_results = sorted(test_results)
  # Tìm index của 'fail'
  ```
- Thảo luận: Share ý tưởng.

**Q&A & Tài liệu:**
- Hỏi đáp tự do.
- Tham khảo:
  - Python docs: docs.python.org/3/tutorial/datastructures.html
  - Sách: "Automate the Boring Stuff with Python" (Ch. 4-5).
  - Odoo testing: odoo.com/documentation (search "testing").

**Kết thúc:** Cảm ơn mọi người! Nếu cần code mẫu full, ping mình nhé. Buổi sau có thể deep dive nếu interest cao.

---

**Lưu ý cho bạn:** Nội dung này đã được tinh chỉnh để chảy mạch lạc hơn, dễ sử dụng trực tiếp. Nếu cần thêm chỉnh sửa, cứ bảo nhé!
```