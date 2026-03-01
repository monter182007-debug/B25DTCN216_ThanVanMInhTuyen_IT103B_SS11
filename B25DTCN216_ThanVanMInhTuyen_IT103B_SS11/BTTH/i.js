// Nhap du lieu
let students = [
  { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];

/**
 * Hàm yêu cầu người dùng nhập ID hợp lệ (Số dương và không được trùng)
 * @param {Array} studentList - Mảng danh sách sinh viên hiện tại để đối chiếu ID
 * @returns {Number} Trả về ID hợp lệ đã được kiểm tra
 */
const inputValidId = (studentList) => {
  let id;
  let isDuplicate;
  do {
    id = +prompt("Nhập ID sinh viên (Số nguyên dương, không được trùng):");

    if (isNaN(id) || id <= 0) {
      alert("❌ LỖI: ID phải là một số nguyên dương! Vui lòng nhập lại.");
      continue;
    }

    isDuplicate = studentList.some((student) => student.id === id);
    if (isDuplicate) {
      alert(`❌ LỖI: ID [${id}] đã có người sử dụng. Vui lòng chọn ID khác!`);
    }
  } while (isNaN(id) || id <= 0 || isDuplicate);

  return id;
};

/**
 * Hàm yêu cầu người dùng nhập Tên (Không được để trống)
 * @returns {String} Trả về tên sinh viên đã được xóa khoảng trắng thừa
 */
const inputValidName = () => {
  let name;
  do {
    name = prompt("Nhập họ tên sinh viên:");
    if (name === null || name.trim() === "") {
      alert("❌ LỖI: Tên sinh viên KHÔNG ĐƯỢC để trống! Vui lòng nhập lại.");
    }
  } while (name === null || name.trim() === "");
  return name.trim();
};

/**
 * Hàm yêu cầu người dùng nhập Tuổi (Từ 15 đến 100 tuổi)
 * @returns {Number} Trả về tuổi hợp lệ
 */
const inputValidAge = () => {
  let age;
  do {
    age = +prompt("Nhập tuổi sinh viên (Từ 15 đến 100):");
    if (isNaN(age) || age < 15 || age > 100) {
      alert(
        "❌ LỖI: Tuổi phải là một CON SỐ nằm trong khoảng từ 15 đến 100! Vui lòng nhập lại.",
      );
    }
  } while (isNaN(age) || age < 15 || age > 100);
  return age;
};

/**
 * Hàm yêu cầu người dùng nhập GPA (Từ 0.0 đến 10.0)
 * @returns {Number} Trả về điểm GPA hợp lệ
 */
const inputValidGPA = () => {
  let gpa;
  do {
    gpa = +prompt("Nhập điểm GPA (Từ 0.0 đến 10.0):");
    if (isNaN(gpa) || gpa < 0 || gpa > 10) {
      alert(
        "❌ LỖI: Điểm GPA phải là CON SỐ từ 0.0 đến 10.0! Vui lòng nhập lại.",
      );
    }
  } while (isNaN(gpa) || gpa < 0 || gpa > 10);
  return gpa;
};

/**
 * Hàm yêu cầu người dùng nhập Trạng thái (Chỉ active hoặc inactive)
 * @returns {String} Trả về chuỗi trạng thái hợp lệ
 */
const inputValidStatus = () => {
  let status;
  do {
    status = prompt("Nhập trạng thái (Chỉ nhập: active hoặc inactive):");
    if (status !== null) status = status.toLowerCase().trim();

    if (status !== "active" && status !== "inactive") {
      alert(
        "❌ LỖI: Trạng thái không hợp lệ! Vui lòng chỉ nhập 'active' hoặc 'inactive'.",
      );
    }
  } while (status !== "active" && status !== "inactive");
  return status;
};

//Cac chuc năng

/**
 * Chức năng 1: Thêm sinh viên mới vào mảng
 * @param {Array} studentList - Mảng danh sách sinh viên
 * @param {Object} newStudent - Đối tượng sinh viên mới cần thêm
 */
const createStudentLogic = (studentList, newStudent) => {
  studentList.push(newStudent);
};

/**
 * Chức năng 3: Lọc danh sách sinh viên đạt học bổng (GPA > 8.0)
 * @param {Array} studentList - Mảng danh sách sinh viên
 * @returns {Array} Trả về mảng mới chứa các sinh viên thỏa mãn điều kiện
 */
const filterScholarshipLogic = (studentList) => {
  return studentList.filter((student) => student.gpa > 8.0);
};

/**
 * Chức năng 4: Cập nhật thông tin sinh viên theo ID
 * @param {Array} studentList - Mảng danh sách sinh viên
 * @param {Number} targetId - ID của sinh viên cần cập nhật
 * @param {String} newName - Tên mới muốn thay đổi
 * @param {Number} newGpa - Điểm GPA mới muốn thay đổi
 * @returns {Boolean} Trả về true nếu cập nhật thành công, false nếu không tìm thấy ID
 */
const updateStudentLogic = (studentList, targetId, newName, newGpa) => {
  const index = studentList.findIndex((student) => student.id === targetId);
  if (index !== -1) {
    studentList[index].name = newName;
    studentList[index].gpa = newGpa;
    return true;
  }
  return false;
};

/**
 * Chức năng 5: Xóa sinh viên khỏi hệ thống dựa vào ID
 * @param {Array} studentList - Mảng danh sách sinh viên
 * @param {Number} targetId - ID của sinh viên cần xóa
 * @returns {Boolean} Trả về true nếu xóa thành công, false nếu không tìm thấy ID
 */
const deleteStudentLogic = (studentList, targetId) => {
  const index = studentList.findIndex((student) => student.id === targetId);
  if (index !== -1) {
    studentList.splice(index, 1);
    return true;
  }
  return false;
};

/**
 * Chức năng 6: Kiểm định tính tuân thủ của dữ liệu (Compliance)
 * @param {Array} studentList - Mảng danh sách sinh viên
 * @returns {Object} Trả về object chứa kết quả kiểm tra (hasUnder18, isAllActive)
 */
const verifyComplianceLogic = (studentList) => {
  const hasUnder18 = studentList.some((student) => student.age < 18);
  const isAllActive = studentList.every(
    (student) => student.status === "active",
  );
  return { hasUnder18, isAllActive };
};

/**
 * Chức năng 7: Tính toán trung bình cộng điểm GPA của toàn bộ sinh viên
 * @param {Array} studentList - Mảng danh sách sinh viên
 * @returns {Number} Trả về điểm trung bình GPA (làm tròn 2 chữ số thập phân)
 */
const calculateAverageGPA = (studentList) => {
  if (studentList.length === 0) return 0;
  const totalGPA = studentList.reduce((sum, student) => sum + student.gpa, 0);
  return +(totalGPA / studentList.length).toFixed(2);
};

/**
 * Chức năng 8: Chuẩn hóa tên sinh viên thành dạng In Hoa (UPPERCASE)
 * @param {Array} studentList - Mảng danh sách sinh viên gốc
 * @returns {Array} Trả về một mảng mới với tên đã được in hoa (không sửa mảng gốc)
 */
const normalizeDataLogic = (studentList) => {
  return studentList.map((student) => {
    return {
      ...student,
      name: student.name.toUpperCase(),
    };
  });
};

// Cac case thuc hienj

let choice;
do {
  choice = +prompt(`
        ====== STUDENT MANAGEMENT SYSTEM ======
        1. Create Student (Thêm sinh viên)
        2. Read All Students (Xem danh sách)
        3. Filter Scholarship Candidates (GPA > 8.0)
        4. Update Student Profile (Sửa thông tin)
        5. Delete Record (Xóa sinh viên)
        6. Compliance Verification (Kiểm định)
        7. Academic Statistics (Thống kê GPA)
        8. Data Normalization (Chuẩn hóa IN HOA)
        0. Exit (Thoát)
        =======================================
        Nhập lựa chọn của bạn:
  `);

  switch (choice) {
    case 1:
      console.log("\n--- THÊM SINH VIÊN MỚI ---");
      let newId = inputValidId(students);
      let name = inputValidName();
      let age = inputValidAge();
      let gpa = inputValidGPA();
      let status = inputValidStatus();

      const newStudent = { id: newId, name, age, gpa, status };
      createStudentLogic(students, newStudent);

      alert(`✅ Đã thêm thành công sinh viên: ${name} (ID: ${newId})`);
      break;

    case 2:
      console.log("\n--- DANH SÁCH SINH VIÊN TOÀN TRƯỜNG ---");
      if (students.length === 0) {
        console.log("Danh sách hiện đang trống!");
      } else {
        console.table(students);
      }
      break;

    case 3:
      console.log("\n--- DANH SÁCH ỨNG VIÊN HỌC BỔNG (>8.0) ---");
      let scholars = filterScholarshipLogic(students);

      if (scholars.length === 0) {
        console.log("Không có sinh viên nào đủ điều kiện.");
      } else {
        console.table(scholars);
        console.log(`=> Tổng cộng: ${scholars.length} ứng viên.`);
      }
      break;

    case 4:
      console.log("\n--- CẬP NHẬT THÔNG TIN ---");
      let idToUpdate = +prompt("Nhập ID sinh viên cần sửa:");

      // Tái sử dụng bộ công cụ Validate cho việc sửa thông tin
      let newName = inputValidName();
      let newGpa = inputValidGPA();

      let isUpdated = updateStudentLogic(students, idToUpdate, newName, newGpa);

      if (isUpdated) {
        alert("✅ Cập nhật thông tin thành công!");
      } else {
        alert(`❌ LỖI: Không tìm thấy sinh viên mang ID ${idToUpdate}`);
      }
      break;

    case 5:
      console.log("\n--- XÓA SINH VIÊN ---");
      let idToDelete = +prompt("Nhập ID sinh viên cần XÓA:");

      let isDeleted = deleteStudentLogic(students, idToDelete);

      if (isDeleted) {
        alert("✅ Đã xóa sinh viên khỏi hệ thống thành công!");
      } else {
        alert(`❌ LỖI: Không tìm thấy sinh viên mang ID ${idToDelete}`);
      }
      break;

    case 6:
      console.log("\n--- KIỂM ĐỊNH DỮ LIỆU ---");
      let verifyResult = verifyComplianceLogic(students);

      console.log(
        `1. Có sinh viên nào dưới 18 tuổi không? => ${verifyResult.hasUnder18 ? "CÓ" : "KHÔNG"}`,
      );
      console.log(
        `2. Tất cả sinh viên đều đang 'active'? => ${verifyResult.isAllActive ? "ĐÚNG" : "SAI"}`,
      );
      break;

    case 7:
      console.log("\n--- THỐNG KÊ HỌC THUẬT ---");
      let avgGpa = calculateAverageGPA(students);
      console.log(`=> Điểm GPA trung bình của toàn bộ sinh viên là: ${avgGpa}`);
      break;

    case 8:
      console.log("\n--- CHUẨN HÓA DỮ LIỆU (TÊN IN HOA) ---");
      let normalizedList = normalizeDataLogic(students);
      console.table(normalizedList);
      console.log("Lưu ý: Đây là bản sao, dữ liệu gốc không bị ảnh hưởng.");
      break;

    case 0:
      alert("Cảm ơn bạn đã sử dụng Hệ thống Quản lý Sinh viên!");
      break;

    default:
      if (choice !== 0) {
        alert("Lựa chọn không hợp lệ. Vui lòng chọn từ 0 đến 8.");
      }
      break;
  }
} while (choice !== 0);
