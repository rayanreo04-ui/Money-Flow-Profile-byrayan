'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import {
  TrendingUp,
  BarChart3,
  Zap,
  Shield,
  Clock,
  Star,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Timer,
  Users,
  Globe,
  HeadphonesIcon,
  CreditCard,
  Lock,
  ChevronRight,
  Crown
} from 'lucide-react'

// Countdown Timer Component
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex items-center justify-center gap-2 md:gap-3">
      <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white px-3 py-2 rounded-lg shadow-lg">
        <span className="text-xl md:text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
      </div>
      <span className="text-2xl font-bold text-amber-600">:</span>
      <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white px-3 py-2 rounded-lg shadow-lg">
        <span className="text-xl md:text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
      </div>
      <span className="text-2xl font-bold text-amber-600">:</span>
      <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white px-3 py-2 rounded-lg shadow-lg">
        <span className="text-xl md:text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
      </div>
    </div>
  )
}

// Features Data
const features = [
  {
    icon: TrendingUp,
    title: 'تحليل تدفق الأموال',
    description: 'تتبع حركة الأموال الذكية في السوق مع تحليل عميق للسيولة'
  },
  {
    icon: BarChart3,
    title: 'ملفات التداول الاحترافية',
    description: 'احصل على ملفات تداول متقدمة تساعدك على اتخاذ قرارات أفضل'
  },
  {
    icon: Zap,
    title: 'إشارات فورية',
    description: 'تنبيهات فورية عند تغيرات السوق المهمة مباشرة على منصتك'
  },
  {
    icon: Shield,
    title: 'دقة عالية',
    description: 'خوارزميات متقدمة مع نسبة دقة تتجاوز 85% في التحليل'
  },
  {
    icon: Clock,
    title: 'تحديثات مستمرة',
    description: 'تحديثات مجانية مدى الحياة مع تحسينات مستمرة للأداء'
  },
  {
    icon: Globe,
    title: 'متوافق مع جميع المنصات',
    description: 'يعمل على TradingView و MetaTrader 4/5 بسلاسة'
  }
]

// Testimonials Data
const testimonials = [
  {
    name: 'أحمد محمد',
    role: 'مضارب محترف',
    avatar: 'أ',
    rating: 5,
    text: 'أداة رائعة! ساعدتني على تحسين قرارات التداول بشكل كبير. أنصح بها كل من يريد تحسين أدائه في السوق.'
  },
  {
    name: 'سارة العلي',
    role: 'مستثمرة',
    avatar: 'س',
    rating: 5,
    text: 'Money Flow Profile غيّر طريقة تحليلي للسوق. الآن أستطيع رؤية ما لا يراه الآخرون. شكراً على هذه الأداة المذهلة!'
  },
  {
    name: 'خالد الراشد',
    role: 'محلل فني',
    avatar: 'خ',
    rating: 5,
    text: 'كنت أبحث عن أداة تساعدني على فهم تدفق الأموال، وهذه الأداة قدمت لي أكثر مما توقعت. دقة عالية وسهولة في الاستخدام.'
  },
  {
    name: 'نورة السعيد',
    role: 'تاجرة',
    avatar: 'ن',
    rating: 5,
    text: 'فريق الدعم ممتاز والأداة تعمل بشكل رائع. حققت أرباحاً جيدة بفضل الإشارات الدقيقة. شكراً لكم!'
  }
]

// Trust Badges
const trustBadges = [
  { icon: Shield, text: 'ضمان استرداد الأموال 30 يوم' },
  { icon: Lock, text: 'دفع آمن 100%' },
  { icon: HeadphonesIcon, text: 'دعم فني 24/7' },
  { icon: Users, text: '+10,000 مستخدم نشط' }
]

export default function Home() {
  const [isBumpChecked, setIsBumpChecked] = useState(false)

  const mainProductUrl = 'https://infinityalgoacademy.net/item/money-flow-profile-luxalgo/'
  const checkoutUrl = 'https://infinityalgoacademy.net/checkout/?fct_cart_hash=8c264e95dcb3e46f1c91c3044f29b180'

  const handleCheckout = () => {
    if (isBumpChecked) {
      // Order bump checkout URL (assuming this would include the upsell)
      window.open(checkoutUrl + '&bump=1', '_blank')
    } else {
      window.open(checkoutUrl, '_blank')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white" dir="rtl">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_left,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-right order-2 lg:order-1">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 mb-6">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-700">عرض حصري - مجاني 100%</span>
              </div>

              {/* Main Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-4">
                Money Flow Profile
                <span className="block text-blue-600 mt-2">LuxAlgo</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 mb-6 max-w-xl mx-auto lg:mx-0 lg:mr-0">
                أداة التداول الاحترافية التي تكشف تدفق الأموال الذكية في السوق
              </p>

              {/* Price */}
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-8">
                <span className="text-4xl sm:text-5xl font-bold text-emerald-600">$0</span>
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 text-base px-3 py-1">
                  مجاني تماماً
                </Badge>
              </div>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
                <Button
                  onClick={handleCheckout}
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02]"
                >
                  احصل عليه مجاناً الآن
                  <ArrowRight className="mr-2 w-5 h-5 rotate-180" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-slate-200 hover:bg-slate-50 text-slate-700"
                  onClick={() => window.open(mainProductUrl, '_blank')}
                >
                  معرفة المزيد
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                {trustBadges.slice(0, 2).map((badge, index) => (
                  <div key={index} className="flex items-center gap-2 text-slate-600 text-sm">
                    <badge.icon className="w-4 h-4 text-emerald-600" />
                    <span>{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative order-1 lg:order-2">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-3xl blur-3xl opacity-20 -z-10 scale-110" />
                
                {/* Main Image */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/50">
                  <img
                    src="/money-flow-profile.png"
                    alt="Money Flow Profile LuxAlgo"
                    className="w-full h-auto object-cover"
                  />
                  
                  {/* Overlay Badge */}
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                    <Crown className="w-5 h-5" />
                    <span className="font-semibold">مجاني</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 border-blue-200 text-blue-600 bg-blue-50">
              المميزات
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              لماذا تختار Money Flow Profile؟
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              أدوات احترافية صُممت خصيصاً لتحسين قرارات التداول وزيادة فرص الربح
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-white border-slate-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Order Bump Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Timer Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-200 rounded-full px-4 py-2 mb-4">
              <Timer className="w-5 h-5 text-amber-600" />
              <span className="text-sm font-semibold text-amber-700">عرض محدود الوقت!</span>
            </div>
            <h3 className="text-lg text-slate-600 mb-4">ينتهي العرض خلال:</h3>
            <CountdownTimer />
          </div>

          {/* Order Bump Card */}
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-3xl blur-2xl opacity-20 -z-10" />
            
            <Card className="border-2 border-amber-400 bg-white overflow-hidden shadow-xl">
              {/* Header Strip */}
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3">
                <div className="flex items-center justify-center gap-2 text-white">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-bold text-lg">عرض حصري - مرة واحدة فقط!</span>
                  <Star className="w-5 h-5 fill-current" />
                </div>
              </div>

              <CardContent className="p-6 md:p-8">
                {/* Product Info */}
                <div className="flex flex-col md:flex-row gap-6 items-start mb-6">
                  <div className="w-full md:w-48 flex-shrink-0">
                    <div className="relative rounded-xl overflow-hidden border border-slate-200">
                      <img
                        src="/infinity-rsi.png"
                        alt="InfinityRSI Divergence V6.2"
                        className="w-full h-auto"
                      />
                      <Badge className="absolute top-2 right-2 bg-emerald-500 text-white">
                        خصم 75%
                      </Badge>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
                      Yes! Upgrade my analysis with the InfinityRSI Divergence V6.2!
                    </h3>
                    <p className="text-slate-600 mb-4">
                      أضف هذه الأداة القوية إلى ترسانة التداول الخاصة بك مع خصم حصري 75%
                    </p>

                    {/* Price Display */}
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-2xl line-through text-slate-400">$50.00</span>
                      <span className="text-4xl font-bold text-emerald-600">$12.50</span>
                      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                        توفير $37.50
                      </Badge>
                    </div>

                    {/* Features List */}
                    <ul className="space-y-2">
                      {[
                        'كشف التباعدات (Divergences) تلقائياً',
                        'إشارات دخول وخروج دقيقة',
                        'متوافق مع جميع الأطر الزمنية',
                        'تحديثات مجانية مدى الحياة'
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-slate-700">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Separator className="my-6 bg-slate-200" />

                {/* Deal Text */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                  <p className="text-amber-800 text-center leading-relaxed">
                    <strong>The Deal:</strong> For a limited time, add this powerful indicator to your toolkit for{' '}
                    <span className="text-emerald-600 font-bold">$12.50 ONLY</span> (Original Price: $50.00). 
                    Don&apos;t miss this <span className="font-bold">75% discount</span> - it won&apos;t be available once you leave this page.
                  </p>
                </div>

                {/* Checkbox */}
                <label className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-emerald-50 border-2 border-blue-200 cursor-pointer hover:border-blue-400 transition-colors mb-6">
                  <Checkbox
                    id="order-bump"
                    checked={isBumpChecked}
                    onCheckedChange={(checked) => setIsBumpChecked(checked as boolean)}
                    className="mt-1 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                  />
                  <div className="flex-1">
                    <span className="font-semibold text-slate-900 block mb-1">
                      نعم! أريد إضافة InfinityRSI Divergence V6.2 مقابل $12.50 فقط
                    </span>
                    <span className="text-sm text-slate-600">
                      أضف هذا المؤشر القوي إلى طلبي ووفر $37.50
                    </span>
                  </div>
                </label>

                {/* CTA Button */}
                <Button
                  onClick={handleCheckout}
                  className={`w-full py-6 text-lg font-semibold rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.01] ${
                    isBumpChecked
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-emerald-500/25'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-blue-500/25'
                  }`}
                >
                  {isBumpChecked ? (
                    <>
                      احصل على الكل مقابل $12.50 فقط
                      <ArrowRight className="mr-2 w-5 h-5 rotate-180" />
                    </>
                  ) : (
                    <>
                      احصل على المنتج المجاني فقط
                      <ArrowRight className="mr-2 w-5 h-5 rotate-180" />
                    </>
                  )}
                </Button>

                <p className="text-center text-sm text-slate-500 mt-4">
                  * يمكن إضافة العرض مرة واحدة فقط. لن يظهر مرة أخرى بعد مغادرة الصفحة.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 border-emerald-200 text-emerald-600 bg-emerald-50">
              آراء العملاء
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              ماذا يقول عملاؤنا؟
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              انضم إلى آلاف المتداولين الذين حققوا نتائج أفضل باستخدام أدواتنا
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-slate-50 border-slate-200 hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    &quot;{testimonial.text}&quot;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{testimonial.name}</p>
                      <p className="text-xs text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Guarantee */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <Shield className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">ضمان استرداد الأموال</h3>
              <p className="text-slate-600 text-sm">
                ضمان استرداد كامل خلال 30 يوم إذا لم تكن راضياً عن المنتج
              </p>
            </div>

            {/* Support */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-100 flex items-center justify-center">
                <HeadphonesIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">دعم فني 24/7</h3>
              <p className="text-slate-600 text-sm">
                فريق دعم متخصص متاح على مدار الساعة للإجابة على استفساراتك
              </p>
            </div>

            {/* Security */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-purple-100 flex items-center justify-center">
                <Lock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">دفع آمن 100%</h3>
              <p className="text-slate-600 text-sm">
                جميع المعاملات مشفرة ومحمية بأحدث تقنيات الأمان
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            جاهز لتحسين تداولاتك؟
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            احصل على Money Flow Profile مجاناً الآن وانضم إلى آلاف المتداولين الناجحين
          </p>
          <Button
            onClick={handleCheckout}
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-6 text-lg font-semibold rounded-xl shadow-xl transition-all duration-300 hover:scale-105"
          >
            احصل عليه مجاناً الآن
            <ChevronRight className="mr-2 w-5 h-5" />
          </Button>
          <p className="text-blue-200 text-sm mt-4">
            لا حاجة لبطاقة ائتمان • تحميل فوري • دعم مجاني
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Infinity Algo Academy
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                نقدم أفضل أدوات التداول والتحليل الفني للمتداولين المحترفين. هدفنا هو مساعدتك على تحقيق نتائج أفضل في الأسواق المالية.
              </p>
              {/* Payment Icons */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-lg">
                  <CreditCard className="w-5 h-5 text-slate-400" />
                  <span className="text-sm text-slate-300">Stripe</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-lg">
                  <span className="text-sm text-slate-300 font-bold">PayPal</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li>
                  <a href={mainProductUrl} target="_blank" className="text-slate-400 hover:text-white text-sm transition-colors">
                    المنتجات
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                    الدعم الفني
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                    سياسة الخصوصية
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                    شروط الاستخدام
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">تواصل معنا</h4>
              <ul className="space-y-2">
                <li className="text-slate-400 text-sm">
                  البريد الإلكتروني: support@infinityalgoacademy.net
                </li>
                <li className="text-slate-400 text-sm">
                  الموقع: infinityalgoacademy.net
                </li>
              </ul>
            </div>
          </div>

          <Separator className="bg-slate-800 mb-8" />

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Infinity Algo Academy. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-4">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-1 text-slate-500 text-xs">
                  <badge.icon className="w-3 h-3" />
                  <span>{badge.text.split(' ').slice(0, 2).join(' ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
