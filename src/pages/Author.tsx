import { motion } from 'motion/react';
import { User, MapPin, School, Brain, Heart, Sparkles, GraduationCap } from 'lucide-react';

export default function Author() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">Tác giả</h1>
        <p className="text-slate-500 mt-1">Thông tin về người phát triển ứng dụng</p>
      </header>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
      >
        {/* Banner */}
        <div className="h-40 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '30px 30px'
          }} />
        </div>

        {/* Avatar + Info */}
        <div className="px-8 pb-8 -mt-16 relative">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="shrink-0"
            >
              <img
                src="/avatar.jpg"
                alt="Trần Thị Kim Thoa"
                className="w-32 h-32 rounded-2xl border-4 border-white shadow-xl object-cover"
              />
            </motion.div>

            <div className="text-center md:text-left pb-2 flex-1">
              <h2 className="text-2xl font-extrabold text-slate-800">Trần Thị Kim Thoa</h2>
              <div className="flex flex-col md:flex-row items-center gap-2 mt-2 text-slate-500">
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-500" />
                  Giáo viên
                </span>
                <span className="hidden md:block text-slate-300">•</span>
                <span className="flex items-center gap-1.5">
                  <School className="w-4 h-4 text-indigo-500" />
                  Trường THPT Hoàng Diệu
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <img
                src="/logo.jpg"
                alt="Logo"
                className="w-20 h-20 rounded-xl shadow-md object-contain bg-white p-1 border border-slate-100"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            Thông tin cá nhân
          </h3>
          <div className="space-y-4">
            <InfoRow label="Họ và tên" value="Trần Thị Kim Thoa" />
            <InfoRow label="Chức vụ" value="Giáo viên" />
            <InfoRow label="Đơn vị" value="Trường THPT Hoàng Diệu" />
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-500">Địa chỉ: </span>
                <span className="text-slate-800 font-medium">Số 1 Mạc Đĩnh Chi, phường Phú Lợi, thành phố Cần Thơ</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-600" />
            Về ứng dụng CaroEdu
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            <strong>CaroEdu</strong> là ứng dụng giáo dục sáng tạo kết hợp trò chơi cờ Caro với trắc nghiệm kiến thức. 
            Ứng dụng giúp học sinh ôn tập và kiểm tra kiến thức một cách thú vị và hiệu quả thông qua gameplay tương tác.
          </p>
          <div className="space-y-2">
            <Feature icon={Sparkles} text="Tích hợp AI Gemini trích xuất câu hỏi tự động" />
            <Feature icon={Heart} text="Game Caro kết hợp trắc nghiệm hấp dẫn" />
            <Feature icon={GraduationCap} text="Hỗ trợ đa môn học: Toán, Lý, Hóa, Sử, Tin..." />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-sm">
      <span className="text-slate-500">{label}: </span>
      <span className="text-slate-800 font-medium">{value}</span>
    </div>
  );
}

function Feature({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-600">
      <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5 text-blue-600" />
      </div>
      {text}
    </div>
  );
}
