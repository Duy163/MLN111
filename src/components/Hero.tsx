import React, { useMemo, useState } from "react";
import { motion } from "motion/react";

interface HeroProps {
  onSelectFaction: (faction: "idealism" | "materialism") => void;
  selectedFaction: "idealism" | "materialism" | null;
}

const EVIDENCE_TABS = [
  {
    key: "lenin",
    label: "Quan điểm của Lênin",
    heading: "Dẫn chứng 1: Nhận thức luận duy vật",
    content:
      '"Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh và tồn tại không lệ thuộc vào cảm giác".',
  },
  {
    key: "semiconductor",
    label: "Bán dẫn 2024",
    heading: "Dẫn chứng 2: Chiến lược Công nghiệp Bán dẫn",
    content:
      "Chính phủ Việt Nam đẩy mạnh đào tạo 50.000 kỹ sư bán dẫn đến năm 2030. Liên kết triết học: định hướng, chiến lược (ý thức) khi được hiện thực hóa trong thực tiễn đào tạo tạo ra lực lượng sản xuất vật chất chất lượng cao.",
  },
  {
    key: "ai",
    label: "AI quốc gia",
    heading: "Dẫn chứng 3: Ứng dụng AI trong chiến lược quốc gia",
    content:
      "Theo Chiến lược quốc gia về nghiên cứu, phát triển và ứng dụng AI đến năm 2030, tri thức về thuật toán và dữ liệu (ý thức) được vật chất hóa thành công cụ sản xuất mới (vật chất), tác động trực tiếp đến năng suất lao động xã hội.",
  },
] as const;

export const Hero: React.FC<HeroProps> = ({
  onSelectFaction,
  selectedFaction,
}) => {
  const [activeEvidenceTab, setActiveEvidenceTab] = useState<
    "lenin" | "semiconductor" | "ai"
  >("lenin");

  const selectedEvidence = useMemo(
    () =>
      EVIDENCE_TABS.find((tab) => tab.key === activeEvidenceTab) ||
      EVIDENCE_TABS[0],
    [activeEvidenceTab],
  );

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden bg-[#f2ece2]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-amber-200/45 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-emerald-200/35 blur-3xl" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(30,41,59,0.08) 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center max-w-6xl mx-auto"
      >
        <div className="mb-8">
          <span className="inline-block px-6 py-2 text-[10px] font-black uppercase tracking-[0.5em] bg-zinc-900 text-white rounded-full shadow-xl">
            TRIẾT HỌC MÁC - LÊNIN
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.08] tracking-tight mb-10 text-zinc-900 uppercase font-display">
          <span className="text-zinc-500">Chủ đề #11</span>
          <br className="hidden lg:block" />
          Cuộc tranh luận <span className="text-indigo-600">2500 năm</span>
          <br className="hidden lg:block" />
          <span className="text-orange-700">
            Vật chất có trước hay ý thức có trước?
          </span>
        </h1>

        <div className="max-w-5xl mx-auto mb-6 rounded-3xl border border-zinc-200/70 bg-white/80 backdrop-blur p-6 md:p-8 shadow-[0_20px_70px_-35px_rgba(20,20,20,0.45)]">
          <p className="text-zinc-800 font-display font-bold text-xl md:text-3xl leading-snug">
            "Một người theo chủ nghĩa duy tâm và một người theo chủ nghĩa duy
            vật gặp nhau và tranh luận về phạm trù vật chất. Họ sẽ có những quan
            điểm khác nhau như thế nào?"
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-12 rounded-3xl border border-zinc-200/70 bg-white/70 backdrop-blur p-6 md:p-8 shadow-[0_20px_70px_-35px_rgba(20,20,20,0.45)]">
          <p className="text-zinc-700 italic font-serif font-normal text-lg md:text-2xl leading-relaxed">
            "Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện
            đại, là vấn đề quan hệ giữa tư duy với tồn tại"
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-4xl mx-auto mt-20">
          {/* Idealism Card */}
          <motion.button
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectFaction("idealism")}
            className={`flex-1 group relative p-10 rounded-[2rem] border-2 transition-all duration-500 text-left ${
              selectedFaction === "idealism"
                ? "border-indigo-600 bg-indigo-50/90 shadow-2xl shadow-indigo-100"
                : "border-zinc-200 bg-white/90 hover:border-indigo-200 hover:shadow-xl"
            }`}
          >
            <div
              className={`mb-8 text-xs font-black uppercase tracking-[0.3em] ${selectedFaction === "idealism" ? "text-indigo-600" : "text-zinc-400"}`}
            >
              CNDT
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight mb-4 text-zinc-900 font-display">
              Chủ nghĩa Duy tâm
            </h3>
            <p className="text-zinc-600 leading-relaxed text-base">
              Khẳng định ý thức, tinh thần là cái có trước và sản sinh ra giới
              tự nhiên.
            </p>
            <div
              className={`mt-10 h-1.5 w-16 rounded-full transition-all duration-500 ${selectedFaction === "idealism" ? "bg-indigo-600 w-full" : "bg-zinc-100 group-hover:bg-indigo-200"}`}
            />
          </motion.button>

          {/* Materialism Card */}
          <motion.button
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectFaction("materialism")}
            className={`flex-1 group relative p-10 rounded-[2rem] border-2 transition-all duration-500 text-left ${
              selectedFaction === "materialism"
                ? "border-orange-700 bg-orange-50/90 shadow-2xl shadow-orange-100"
                : "border-zinc-200 bg-white/90 hover:border-orange-200 hover:shadow-xl"
            }`}
          >
            <div
              className={`mb-8 text-xs font-black uppercase tracking-[0.3em] ${selectedFaction === "materialism" ? "text-orange-700" : "text-zinc-400"}`}
            >
              CNDV
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight mb-4 text-zinc-900 font-display">
              Chủ nghĩa Duy vật
            </h3>
            <p className="text-zinc-600 leading-relaxed text-base">
              Khẳng định vật chất là cái có trước và giữ vai trò quyết định ý
              thức.
            </p>
            <div
              className={`mt-10 h-1.5 w-16 rounded-full transition-all duration-500 ${selectedFaction === "materialism" ? "bg-orange-700 w-full" : "bg-zinc-100 group-hover:bg-orange-200"}`}
            />
          </motion.button>
        </div>

        <div className="max-w-5xl mx-auto mt-10 rounded-3xl border border-zinc-200 bg-white/90 p-4 md:p-6 text-left">
          <div className="flex flex-wrap gap-2 mb-4">
            {EVIDENCE_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveEvidenceTab(tab.key)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-black uppercase tracking-[0.15em] transition-all ${
                  activeEvidenceTab === tab.key
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-[#fcfbf7] p-5 md:p-6">
            <h4 className="text-zinc-900 font-display font-bold text-xl md:text-2xl mb-3">
              {selectedEvidence.heading}
            </h4>
            <p className="text-zinc-700 leading-relaxed text-base md:text-lg">
              {selectedEvidence.content}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
