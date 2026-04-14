import { Faction } from "../types";

const SOURCE_DOC_URL = "/assets/tailieu.pdf";

export const FACTIONS: Record<"idealism" | "materialism", Faction> = {
  idealism: {
    id: "idealism",
    name: "Chủ nghĩa Duy tâm (CNDT)",
    title: "Ý thức có trước",
    description:
      "Ở mặt bản thể luận, CNDT khẳng định ý thức/tinh thần có trước. Ở mặt nhận thức luận, CNDT thường dẫn tới bất khả tri hoặc xem nhận thức là hồi tưởng về thế giới ý niệm.",
    color: "text-indigo-600",
    accentColor: "bg-indigo-600",
    bgColor: "bg-indigo-50",
    nodes: [
      {
        id: "i1",
        title: "Góc độ bản thể luận (Ontology)",
        summary:
          "Trả lời câu hỏi: Cái gì có trước và quyết định thế giới? CNDT chọn ý thức, tinh thần là cái có trước.",
        details: [
          "Câu hỏi trung tâm: Vật chất có trước hay ý thức có trước?",
          "Lập trường CNDT: ý thức/tinh thần có trước, vật chất là cái có sau.",
        ],
        quote:
          "Người theo chủ nghĩa duy tâm (CNDT) sẽ khẳng định rằng ý thức, tinh thần là cái có trước và sản sinh ra giới tự nhiên.",
        pageNumber: 2,
        sourceUrl: SOURCE_DOC_URL,
        note: "Nguồn nội dung: nhóm slide Ontology do bạn cung cấp.",
      },
      {
        id: "i2",
        title: "Duy tâm chủ quan",
        summary: "Mọi sự vật chỉ là phức hợp của những cảm giác của chủ thể.",
        details: [
          "Không thừa nhận vật chất tồn tại độc lập với chủ thể cảm nhận.",
          "Vật chất chỉ hiện hữu trong quá trình được cảm nhận.",
        ],
        quote:
          "Vật chất không tự thân tồn tại; nó chỉ hiện hữu khi tôi cảm nhận được nó.",
        pageNumber: 4,
        sourceUrl: SOURCE_DOC_URL,
        note: "Nguồn nội dung: slide so sánh CNDV/CNDT (bản thể luận).",
      },
      {
        id: "i3",
        title: "Duy tâm khách quan",
        summary:
          "Vật chất là sản phẩm của ý niệm tuyệt đối hoặc tinh thần thế giới.",
        details: [
          "Thừa nhận thế giới ý niệm tồn tại độc lập, chi phối thế giới vật chất.",
          "Vật chất được coi là hình thức biểu hiện khác của ý thức.",
        ],
        quote:
          "Thế giới vật chất chỉ là một hình thức tồn tại khác của ý thức.",
        pageNumber: 4,
        sourceUrl: SOURCE_DOC_URL,
        note: "Nguồn nội dung: slide so sánh CNDV/CNDT (bản thể luận).",
      },
      {
        id: "i4",
        title: "Góc độ nhận thức luận (Epistemology)",
        summary:
          "CNDT thường dẫn đến thuyết bất khả tri hoặc quan niệm nhận thức chỉ là sự hồi tưởng của linh hồn về thế giới ý niệm.",
        details: [
          "Câu hỏi: Con người có thể hiểu được bản chất vật chất không?",
          "CNDT: hoặc phủ nhận khả năng nhận thức bản chất thế giới vật chất, hoặc giải thích nhận thức theo hướng tinh thần thuần túy.",
        ],
        quote:
          "Người theo chủ nghĩa duy tâm thường dẫn đến Thuyết bất khả tri (không thể biết) hoặc cho rằng nhận thức chỉ là sự 'hồi tưởng' của linh hồn về thế giới ý niệm.",
        pageNumber: 5,
        sourceUrl: SOURCE_DOC_URL,
        note: "Nguồn nội dung: slide Epistemology (CNDT).",
      },
    ],
  },
  materialism: {
    id: "materialism",
    name: "Chủ nghĩa Duy vật (CNDV)",
    title: "Vật chất có trước",
    description:
      "CNDV khẳng định vật chất có trước, quyết định ý thức; đồng thời tin vào khả năng nhận thức thế giới của con người và nhấn mạnh vai trò thực tiễn xã hội.",
    color: "text-orange-700",
    accentColor: "bg-orange-700",
    bgColor: "bg-orange-50",
    nodes: [
      {
        id: "m1",
        title: "Góc độ bản thể luận (Ontology)",
        summary: "CNDV khẳng định vật chất là cái có trước, quyết định ý thức.",
        details: [
          "Đối lập với CNDT ở câu hỏi nền tảng: cái nào có trước.",
          "Ý thức là sự phản ánh của hiện thực khách quan.",
        ],
        quote:
          "Người theo chủ nghĩa duy vật (CNDV) sẽ khẳng định vật chất là cái có trước, quyết định ý thức.",
        pageNumber: 3,
        sourceUrl: SOURCE_DOC_URL,
        note: "Nguồn nội dung: slide Ontology so sánh CNDV/CNDT.",
      },
      {
        id: "m2",
        title: "Ba hình thức lịch sử của CNDV",
        summary:
          "Từ duy vật chất phác, duy vật siêu hình đến duy vật biện chứng.",
        details: [
          "Duy vật chất phác (cổ đại): quy vật chất về vật thể hữu hình, cảm tính.",
          "Duy vật siêu hình: đồng nhất vật chất với khối lượng, quy vận động về cơ học, xem các phạm trù tách rời.",
          "Duy vật biện chứng: coi thế giới luôn vận động, biến đổi và có liên hệ phổ biến.",
        ],
        quote:
          "Duy vật biện chứng là hình thức hiện đại, linh hoạt, thừa nhận ý thức có thể tác động trở lại vật chất trong thực tiễn.",
        pageNumber: 4,
        sourceUrl: SOURCE_DOC_URL,
        note: "Nguồn nội dung: slide tổng quan nhánh CNDV.",
      },
      {
        id: "m3",
        title: "Góc độ nhận thức luận (Epistemology)",
        summary:
          "CNDV tin vào thuyết khả tri: con người có khả năng nhận thức thế giới khách quan.",
        details: [
          "Nhận thức là quá trình phản ánh hiện thực khách quan vào tư duy.",
          "Quan điểm vật chất của Lênin là nền tảng lý luận cho lập trường khả tri.",
        ],
        quote:
          "Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh và tồn tại không lệ thuộc vào cảm giác.",
        pageNumber: 5,
        sourceUrl: SOURCE_DOC_URL,
        note: "Trích quan điểm vật chất của V.I. Lênin theo slide bạn cung cấp.",
      },
    ],
  },
};
