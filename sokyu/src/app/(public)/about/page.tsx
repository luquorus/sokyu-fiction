import { BookOpen, Heart, Mail, Github, Twitter } from 'lucide-react'
import { Card } from '@/components/ui'

export const metadata = {
  title: 'Giới thiệu',
  description: 'Giới thiệu về Sokyu Fiction Blog',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-sakura-100 dark:bg-sakura-900/30 mb-6">
              <BookOpen className="h-10 w-10 text-sakura-500" />
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-medium mb-4">
              <span className="text-gradient">Về Sokyu</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 font-serif italic">
              "Nơi những câu chuyện được kể dưới tán hoa anh đào"
            </p>
          </div>

          {/* Content */}
          <Card className="mb-8 animate-slide-up">
            <div className="prose-sakura">
              <h2 className="text-2xl font-display font-medium mb-4">Xin chào!</h2>
              
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Chào mừng bạn đến với <strong>Sokyu</strong> – không gian nhỏ bé nơi tôi chia sẻ 
                những câu chuyện hư cấu của mình. Cái tên "Sokyu" (蒼穹) trong tiếng Nhật có nghĩa 
                là "bầu trời xanh thẳm", gợi lên hình ảnh một bầu trời trong xanh mùa xuân với 
                những cánh hoa anh đào bay trong gió.
              </p>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Tôi tin rằng mỗi câu chuyện đều mang trong mình một thế giới riêng – với những 
                nhân vật có tâm hồn, những cuộc phiêu lưu đầy cảm xúc, và những bài học giá trị. 
                Qua từng trang viết, tôi hy vọng có thể đưa bạn đến những thế giới ấy.
              </p>

              <h3 className="text-xl font-display font-medium mt-8 mb-4">Về các câu chuyện</h3>
              
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Các tác phẩm tại đây chủ yếu thuộc thể loại fantasy và slice-of-life, với 
                bối cảnh thường là Nhật Bản hoặc những thế giới lấy cảm hứng từ văn hóa Đông Á. 
                Tôi yêu thích việc kết hợp yếu tố thần thoại, ma thuật với những khoảnh khắc 
                đời thường đầy cảm động.
              </p>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Mỗi chapter được viết với tất cả tình yêu và sự cẩn thận. Tôi hy vọng bạn sẽ 
                tìm thấy điều gì đó ý nghĩa trong từng câu chữ – dù đó là một nụ cười, một 
                suy nghĩ, hay đơn giản chỉ là vài phút thư giãn trong ngày bận rộn.
              </p>

              <h3 className="text-xl font-display font-medium mt-8 mb-4">Tương tác</h3>
              
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Tôi rất trân trọng mọi phản hồi từ độc giả. Dù là một lời khen, một góp ý, 
                hay chỉ đơn giản là chia sẻ cảm xúc của bạn về câu chuyện – tất cả đều là 
                động lực to lớn giúp tôi tiếp tục viết.
              </p>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Cảm ơn bạn đã ghé thăm Sokyu. Chúc bạn có những phút giây thú vị với 
                những câu chuyện tại đây! 🌸
              </p>
            </div>
          </Card>

          {/* Contact */}
          <Card className="text-center animate-slide-up" style={{ animationDelay: '100ms' }}>
            <h3 className="text-xl font-display font-medium mb-4 flex items-center justify-center gap-2">
              <Heart className="h-5 w-5 text-sakura-500" />
              Liên hệ
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Bạn có thể liên hệ với tôi qua các kênh sau:
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="mailto:contact@sokyu.blog"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-sakura-100 dark:hover:bg-sakura-900/30 transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
                <span className="text-sm">Email</span>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-sky-100 dark:hover:bg-sky-900/30 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
                <span className="text-sm">Twitter</span>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
                <span className="text-sm">GitHub</span>
              </a>
            </div>
          </Card>

          {/* Quote */}
          <div className="mt-12 text-center animate-fade-in" style={{ animationDelay: '200ms' }}>
            <blockquote className="text-xl font-serif italic text-gray-500 dark:text-gray-400">
              "Mỗi cánh hoa rơi là một câu chuyện, <br />
              mỗi trang sách lật là một hành trình."
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  )
}

