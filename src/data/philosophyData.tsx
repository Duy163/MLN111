import { Faction } from '../types';

// Vì file nằm trong thư mục public, ta chỉ cần dùng đường dẫn tuyệt đối tính từ gốc "/"
// Trình duyệt sẽ hiểu là tìm trong thư mục public khi chạy môi trường dev hoặc build.
const LOCAL_PDF_URL = "/assets/tailieu.pdf"; 

export const FACTIONS: Record<string, Faction> = {
  idealism: {
    id: 'idealism',
    name: 'Chủ nghĩa Duy tâm',
    title: 'Idealism',
    description: 'Thế giới là sản phẩm của ý thức, tinh thần hoặc ý niệm.',
    color: 'text-indigo-600',
    accentColor: 'bg-indigo-600',
    bgColor: 'bg-indigo-50',
    nodes: [
      {
        id: 'i1',
        title: 'Phủ nhận "tự thân tồn tại"',
        summary: 'Sự vật không tồn tại độc lập với nhận thức.',
        quote: 'Thừa nhận sự tồn tại của sự vật, hiện tượng nhưng phủ nhận đặc trưng "tự thân tồn tại" của chúng.',
        pageNumber: 2, // Số trang thực tế trong file của bạn
        sourceUrl: LOCAL_PDF_URL
      },
      {
        id: 'i2',
        title: 'Duy tâm chủ quan',
        summary: 'Thế giới là phức hợp của cảm giác.',
        quote: 'Vật chất chỉ là tổ hợp, phức hợp cảm giác của con người. Khách thể tiêu tan, cái còn lại chỉ là chủ thể.',
        pageNumber: 2, 
        sourceUrl: LOCAL_PDF_URL
      },
      {
        id: 'i3',
        title: 'Duy tâm khách quan',
        summary: 'Vật chất là sự tha hóa của tinh thần.',
        quote: 'Vật chất do "sự tha hóa" của "tinh thần thế giới", là sản phẩm của ý niệm, ý niệm tuyệt đối. Nó là một hình thức tồn tại khác của ý thức.',
        pageNumber: 2,
        sourceUrl: LOCAL_PDF_URL
      }
    ]
  },
  materialism: {
    id: 'materialism',
    name: 'Chủ nghĩa Duy vật',
    title: 'Materialism',
    description: 'Vật chất là cái có trước, quyết định ý thức.',
    color: 'text-orange-700',
    accentColor: 'bg-orange-700',
    bgColor: 'bg-orange-50',
    nodes: [
      {
        id: 'm1',
        title: 'Duy vật cổ đại',
        summary: 'Thừa nhận thế giới vật chất tồn tại khách quan.',
        quote: 'Lấy giới tự nhiên giải thích giới tự nhiên, thừa nhận thế giới vật chất tồn tại khách quan. Quy về một hay một vài dạng vật thể cụ thể xem chúng là khởi nguyên của thế giới.',
        pageNumber: 4,
        sourceUrl: LOCAL_PDF_URL
      },
      {
        id: 'm2',
        title: 'Duy vật siêu hình',
        summary: 'Đồng nhất vật chất với nguyên tử/khối lượng.',
        quote: 'Thừa nhận vật chất là nguyên tử, đồng nhất vật chất với khối lượng. Xem các vật chất cấu tạo nên sự vật là bất biến.',
        pageNumber: 2,
        sourceUrl: LOCAL_PDF_URL
      },
      {
        id: 'm3',
        title: 'Duy vật biện chứng',
        summary: 'Thực tại khách quan độc lập với cảm giác.',
        quote: 'Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh và tồn tại không lệ thuộc vào cảm giác.',
        pageNumber: 6,
        sourceUrl: LOCAL_PDF_URL
      }
    ]
  }
};