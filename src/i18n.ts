import i18nCore from 'i18next'
import { initReactI18next } from 'react-i18next'

const en={
 nav:{home:'Home',editor:'Code Editor',runner:'Code Runner',algorithms:'Algorithms',ai:'AI Assistant',projects:'Project Hub',practice:'Practice',snippets:'Snippets',workspace:'Workspace',settings:'Settings'},
 header:{noWorkspace:'No workspace opened',search:'Quick search'},
 status:{ready:'Ready'},
 home:{welcome:'Welcome to Cophant',subtitle:'Code. Learn. Create.',section:'START HERE',quickAccess:'Quick access',openFolder:'Open folder',openFile:'Open file',recent:'Recently opened',noRecent:'No recent files yet',activity:'Application status',ready:'System ready',readySub:'Local workspace initialized'},
 quick:{editor:'Code Editor',editorSub:'Write and manage source files',runner:'Code Runner',runnerSub:'Compile and run code locally',algorithms:'Algorithm Library',algorithmsSub:'Explore 5 levels of algorithms',ai:'AI Assistant',aiSub:'Explain, debug and generate code'},
 common:{viewAll:'View all'},editor:{explorer:'EXPLORER',run:'Run',save:'Save',openPrompt:'Open a file or folder to begin'},
 runner:{eyebrow:'LOCAL EXECUTION',title:'Code Runner',run:'Run code',running:'Running...',input:'Custom input',inputPlaceholder:'Enter program input...',output:'Output console',emptyOutput:'Run your program to see output.',noOutput:'Program finished with no output.',desktopOnly:'Code execution is available in the desktop application.'},
 algorithms:{eyebrow:'OFFLINE REFERENCE',title:'Algorithm Library',search:'Search algorithms',time:'Time complexity',space:'Space complexity',source:'Source code'},
 ai:{eyebrow:'OPTIONAL INTEGRATION',title:'AI Assistant',new:'New conversation',history:'Conversation history',noHistory:'No conversations yet',ask:'What can I help you build?',configHint:'Configure an API provider in Settings, or run locally without AI.',you:'You',send:'Send',placeholder:'Ask about code, debugging or algorithms...',error:'AI request failed',desktopOnly:'Configure an API key in Settings to use the AI Assistant.'},
 projects:{eyebrow:'TEMPLATES',title:'Project Hub',search:'Search projects',create:'Create from template'},
 practice:{eyebrow:'LOCAL JUDGE',title:'Practice & Challenges',input:'Input',output:'Output',openEditor:'Open in Editor',run:'Submit solution',desktopOnly:'Practice execution is available in the desktop application.'},
 snippets:{eyebrow:'CODE COLLECTION',title:'Snippet Manager',search:'Search snippets',open:'Open in Editor',empty:'No snippets saved yet',new:'New snippet',name:'Snippet name',save:'Save snippet'},
 workspace:{eyebrow:'LOCAL WORKSPACE',title:'Workspace',choose:'Choose folder',explorer:'Project explorer',empty:'Open a folder to see files',directory:'Working directory',noDirectory:'No directory selected',projects:'Project',local:'Local-first',files:'Files'},
 settings:{eyebrow:'PREFERENCES',title:'Settings',appearance:'Appearance',editor:'Editor',execution:'Code execution',ai:'AI',storage:'Storage',theme:'Theme',themeHint:'Choose the application appearance',light:'Light',dark:'Dark',language:'Interface language',languageHint:'Changes are applied instantly',accent:'Accent color',accentHint:'Used for highlights and controls',fontSize:'Font size',minimap:'Minimap',wordWrap:'Word wrap',endpoint:'API endpoint',apiKey:'API key',model:'Model'}
}
const vi={
 nav:{home:'Trang chủ',editor:'Trình soạn thảo',runner:'Trình chạy mã',algorithms:'Thư viện thuật toán',ai:'Trợ lý AI',projects:'Kho dự án',practice:'Luyện tập',snippets:'Đoạn mã',workspace:'Không gian làm việc',settings:'Cài đặt'},
 header:{noWorkspace:'Chưa mở không gian làm việc',search:'Tìm nhanh'},
 status:{ready:'Sẵn sàng'},
 home:{welcome:'Chào mừng đến với Cophant',subtitle:'Viết code. Học hỏi. Sáng tạo.',section:'BẮT ĐẦU',quickAccess:'Truy cập nhanh',openFolder:'Mở thư mục',openFile:'Mở tệp',recent:'Tệp đã mở gần đây',noRecent:'Chưa có tệp gần đây',activity:'Trạng thái ứng dụng',ready:'Hệ thống sẵn sàng',readySub:'Không gian làm việc cục bộ đã khởi tạo'},
 quick:{editor:'Trình soạn thảo',editorSub:'Viết và quản lý mã nguồn',runner:'Trình chạy mã',runnerSub:'Biên dịch và chạy mã cục bộ',algorithms:'Thư viện thuật toán',algorithmsSub:'Khám phá 5 cấp độ thuật toán',ai:'Trợ lý AI',aiSub:'Giải thích, gỡ lỗi và tạo mã'},
 common:{viewAll:'Xem tất cả'},editor:{explorer:'DANH MỤC',run:'Chạy',save:'Lưu',openPrompt:'Mở tệp hoặc thư mục để bắt đầu'},
 runner:{eyebrow:'CHẠY CỤC BỘ',title:'Trình chạy mã',run:'Chạy mã',running:'Đang chạy...',input:'Dữ liệu đầu vào',inputPlaceholder:'Nhập dữ liệu cho chương trình...',output:'Bảng điều khiển',emptyOutput:'Chạy chương trình để xem kết quả.',noOutput:'Chương trình kết thúc không có đầu ra.',desktopOnly:'Chức năng chạy mã có trong ứng dụng máy tính.'},
 algorithms:{eyebrow:'TÀI LIỆU NGOẠI TUYẾN',title:'Thư viện thuật toán',search:'Tìm thuật toán',time:'Độ phức tạp thời gian',space:'Độ phức tạp không gian',source:'Mã nguồn'},
 ai:{eyebrow:'TÍCH HỢP TUỲ CHỌN',title:'Trợ lý AI',new:'Cuộc trò chuyện mới',history:'Lịch sử trò chuyện',noHistory:'Chưa có cuộc trò chuyện',ask:'Tôi có thể giúp bạn xây dựng gì?',configHint:'Cấu hình nhà cung cấp API trong Cài đặt hoặc sử dụng ứng dụng mà không cần AI.',you:'Bạn',send:'Gửi',placeholder:'Hỏi về mã, gỡ lỗi hoặc thuật toán...',error:'Yêu cầu AI thất bại',desktopOnly:'Cấu hình khóa API trong Cài đặt để sử dụng Trợ lý AI.'},
 projects:{eyebrow:'MẪU DỰ ÁN',title:'Kho dự án',search:'Tìm dự án',create:'Tạo từ mẫu'},
 practice:{eyebrow:'BỘ CHẤM CỤC BỘ',title:'Luyện tập & thử thách',input:'Đầu vào',output:'Đầu ra',openEditor:'Mở trong trình soạn thảo',run:'Nộp lời giải',desktopOnly:'Chức năng luyện tập có trong ứng dụng máy tính.'},
 snippets:{eyebrow:'BỘ SƯU TẬP MÃ',title:'Quản lý đoạn mã',search:'Tìm đoạn mã',open:'Mở trong trình soạn thảo',empty:'Chưa lưu đoạn mã',new:'Đoạn mã mới',name:'Tên đoạn mã',save:'Lưu đoạn mã'},
 workspace:{eyebrow:'KHÔNG GIAN CỤC BỘ',title:'Không gian làm việc',choose:'Chọn thư mục',explorer:'Trình khám phá',empty:'Mở thư mục để xem tệp',directory:'Thư mục làm việc',noDirectory:'Chưa chọn thư mục',projects:'Dự án',local:'Ưu tiên cục bộ',files:'Tệp'},
 settings:{eyebrow:'TÙY CHỈNH',title:'Cài đặt',appearance:'Giao diện',editor:'Trình soạn thảo',execution:'Chạy mã',ai:'AI',storage:'Lưu trữ',theme:'Chủ đề',themeHint:'Chọn giao diện ứng dụng',light:'Sáng',dark:'Tối',language:'Ngôn ngữ giao diện',languageHint:'Thay đổi được áp dụng ngay',accent:'Màu nhấn',accentHint:'Dùng cho điểm nhấn và nút điều khiển',fontSize:'Cỡ chữ',minimap:'Bản đồ mã',wordWrap:'Ngắt dòng',endpoint:'Điểm cuối API',apiKey:'Khóa API',model:'Mô hình'}
}

i18nCore.use(initReactI18next).init({resources:{en:{translation:en},vi:{translation:vi}},lng:'en',fallbackLng:'en',supportedLngs:['en','vi'],interpolation:{escapeValue:false}})
export default i18nCore
