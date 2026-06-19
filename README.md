# MediFlow 

🚀 **Live Demo:** [https://medi-flow-vnptai-wfx2.vercel.app/](https://medi-flow-vnptai-wfx2.vercel.app/)

> **VNPT AI Hackathon - Age of AInicorns** 
> 
> Dự án của đội chúng tôi đã tự hào tham gia cuộc thi **VNPT AI Hackathon - Age of AInicorns**. Chúng tôi rất vinh dự khi lọt vào **Top 20 đội xuất sắc nhất của Track 1**! 

<div align="center">
  <img src="Chứng%20chủ%20VNPTAI.png" alt="Chứng nhận VNPT AI" width="800"/>
</div>

*Lưu ý: Dự án hiện đang trong quá trình phát triển và liên tục được cải thiện.*

##  Tổng quan dự án

**MediFlow** là một hệ thống ứng dụng Full-stack hiện đại được thiết kế với giao diện người dùng có tính tương tác cao và tích hợp AI.

##  Cấu trúc dự án (Monorepo)

Dự án được phân chia thành các workspace như sau:

### 1. Frontend (`apps/web`)
Giao diện người dùng được xây dựng với:
- **Framework:** Next.js
- **UI/Styling:** Tailwind CSS, Radix UI
- **Hiệu ứng & 3D:** Framer Motion, Three.js
- **Xác thực:** NextAuth

### 2. Backend API (`apps/api`)
Dịch vụ API mạnh mẽ và có khả năng mở rộng:
- **Framework:** NestJS
- **Cơ sở dữ liệu:** MongoDB (Mongoose)
- **Xác thực & Bảo mật:** JWT, Passport, Google OAuth20

### 3. AI Agents (`packages/ai-agents` & `apps/api/src/agents`)
Hệ thống sử dụng kiến trúc tác nhân AI (Agent-based) để tự động hóa các luồng nghiệp vụ y tế phức tạp. Các Agent tiêu biểu bao gồm:
- **Intake Agent**: Chuyên thu thập thông tin ban đầu, hồ sơ và triệu chứng của bệnh nhân.
- **Routing Agent**: Phân tích và định tuyến thông minh người bệnh đến đúng chuyên khoa hoặc bác sĩ phù hợp.
- **Medivoice Agent**: Trợ lý ảo giọng nói tương tác trực tiếp với người dùng.
- **Orchestrator Agent**: Đóng vai trò tổng kiểm soát, điều phối hoạt động của các tác nhân con để đảm bảo luồng (flow) liền mạch.

##  Tích hợp VNPT AI APIs

Dự án tự hào tích hợp sâu sắc các dịch vụ trí tuệ nhân tạo hàng đầu từ hệ sinh thái **VNPT AI** để mang lại trải nghiệm thông minh:

- **VNPT SmartVoice (STT & TTS)**: Chuyển đổi giọng nói thành văn bản (Speech-to-Text) và văn bản thành giọng nói (Text-to-Speech), cho phép giao tiếp bằng giọng nói tự nhiên. Tích hợp tính năng phân tích cảm xúc và tóm tắt cuộc hội thoại.
- **VNPT SmartBot / LLM**: Cung cấp khả năng xử lý ngôn ngữ tự nhiên (NLP) mạnh mẽ, giúp chatbot hiểu đúng ý định người dùng và tư vấn y tế cơ bản một cách chính xác.

##  Hướng dẫn cài đặt

### Yêu cầu hệ thống
- Node.js (phiên bản 20 trở lên)
- npm / yarn / pnpm
- MongoDB

### Khởi chạy dự án

**Khởi chạy Backend (API):**
```bash
cd apps/api
npm install
npm run start:dev
```

**Khởi chạy Frontend (Web):**
```bash
cd apps/web
npm install
npm run dev
```

Mở trình duyệt và truy cập `http://localhost:3000` để xem kết quả.
