"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import {
  Cloud,
  Server,
  Sparkles,
  PlayCircle,
  Webhook,
  Images,
  GitBranch,
  ShieldCheck,
  Boxes,
  ArrowRight,
  Github,
  Table2,
  BookOpen,
  Sun,
  Moon,
  Laptop,
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

export default function Home() {
  const heroTitle = "Stop manually updating Notion";
  const heroSub =
    "A supercharged Notion template with Linear-inspired workflows. GitHub sync, live charts and more. All the boring stuff runs itself while you ship.";
  const navItems = useMemo(
    () => [
      { label: "功能", href: "#features" },
      { label: "示例", href: "#examples" },
      { label: "开始", href: "#start" },
      { label: "对比", href: "#compare" },
      { label: "场景", href: "#scenarios" },
      { label: "文档", href: "#docs" },
    ],
    [],
  );

  return (
    <div className="min-h-screen">
      <SiteNav items={navItems} />
      <main className="pt-16">
        <HeroSection title={heroTitle} sub={heroSub} />
        <Features />
        <DemoImmersive />
        <HowToStart />
        <CloudVsSelf />
        <Scenarios />
        <Testimonials />
        <TechResources />
        <FAQ />
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteNav({ items }: { items: { label: string; href: string }[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const ids = items.map((i) => (i.href.startsWith("#") ? i.href.slice(1) : "")).filter(Boolean);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { root: null, rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
      observer.disconnect();
    };
  }, [items]);

  return (
    <div className="sticky top-0 pt-4 z-50 bg-gradient-to-b from-background/80 via-background/60 to-transparent">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex w-full items-center justify-between rounded-full border px-4 py-2 shadow-lg backdrop-blur-xl supports-[backdrop-filter]:bg-background/40 bg-background/50">
          <Link href="#" className="group inline-flex items-center gap-2">
            <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20 transition-transform group-hover:rotate-6">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-semibold">LinearNotion</span>
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {items.map((item) => {
              const id = item.href.startsWith("#") ? item.href.slice(1) : "";
              const isActive = activeId === id;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "text-sm px-3 py-1 transition-colors",
                    isActive ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden md:inline-flex">
                  查看 Demo
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>交互式 Demo</DialogTitle>
                  <DialogDescription>示例：Issue → Done → 记录新增 → 报表图片生成并展示</DialogDescription>
                </DialogHeader>
                <div className="h-48 rounded-lg border" />
              </DialogContent>
            </Dialog>
            <Button size="sm">获取模板</Button>
            <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
              <Link href="https://github.com/" className="inline-flex items-center gap-1">
                <Github className="h-4 w-4" />
                GitHub
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSection({ title, sub }: { title: string; sub: string }) {
  return (
    <section id="hero" className="relative -mt-16 pt-16 overflow-hidden scroll-mt-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
        <motion.div {...fadeIn}>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Stop <span className="text-primary line-through">manually</span> updating Notion status
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg">获取免费模板</Button>
            <Button variant="secondary" size="lg">
              <PlayCircle className="mr-1 h-4 w-4" />
              查看 Demo
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Open source</Badge>
            <Badge variant="secondary">Webhook powered</Badge>
            <Badge variant="secondary">AI analytics</Badge>
            <Badge variant="secondary">Deploy anywhere</Badge>
          </div>
        </motion.div>

        <motion.div {...fadeIn} transition={{ ...(fadeIn as any).transition, delay: 0.15 }} className="relative">
          <div className="relative h-[340px] w-full">
            <motion.div
              initial={{ y: 30, opacity: 0, rotate: -1 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.03 }}
              className="absolute left-0 top-8 w-[72%] rounded-2xl border bg-card p-4 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">模板（Issue / Epic / Cycle）</div>
                <Badge variant="outline">免费模板</Badge>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                <div className="rounded-md border p-3">priority · estimate</div>
                <div className="rounded-md border p-3">assignee · status</div>
                <div className="rounded-md border p-3">repo_link</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ y: -20, opacity: 0, rotate: 1 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ delay: 0.35, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.03 }}
              className="absolute right-0 top-0 w-[68%] rounded-2xl border bg-card p-4 shadow-lg"
            >
              <div className="flex items-center gap-2 text-sm font-medium">Issue → Done → 完成记录 + GitHub 同步</div>
              <div className="mt-3 rounded-md border p-3 text-xs">
                payload: {"{"} issue_id, event_type, timestamp, actor {"}"}
        </div>
            </motion.div>
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.03 }}
              className="absolute bottom-0 right-[10%] w-[60%] rounded-2xl border bg-card p-4 shadow-lg"
            >
              <div className="mb-2 flex items-center gap-2 text-sm font-medium">报表渲染（燃尽/统计）</div>
              <div className="h-24 w-full rounded-md bg-gradient-to-tr from-blue-600/15 via-green-500/15 to-amber-500/15" />
              <div className="mt-2 text-xs text-muted-foreground">生成 PNG/SVG，嵌入 Notion</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          initial={{ scale: 0.9, opacity: 0.6 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 8, ease: "easeInOut" as any }}
          className="absolute left-1/2 top-[-120px] h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl"
        />
        <motion.div
          initial={{ scale: 1.1, opacity: 0.6 }}
          animate={{ scale: 0.95, opacity: 1 }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 10, ease: "easeInOut" as any }}
          className="absolute right-[-80px] top-[180px] h-[280px] w-[280px] rounded-full bg-green-500/10 blur-3xl"
        />
      </div>
    </section>
  );
}

function Features() {
  return (
    <motion.section {...fadeIn} id="features" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-semibold mb-4">核心功能</h2>
        <p className="text-balance text-lg text-muted-foreground mb-16">
          在 Notion 上沿用 Linear 的数据模型与治理思路，配合开源渲染与受控自动化，让交付可追溯、复盘更快、周报自动生成。
        </p>
      </div>

      <div className="grid auto-rows-[minmax(140px,_auto)] grid-cols-12 gap-6">
        <BentoCard
          className="col-span-12 md:col-span-7 md:row-span-2"
          title="受控自动化（我们提供的 webhook）"
          icon={<Webhook className="h-5 w-5" />}
          badge="托管"
        >
          模拟事件：Issue 完成 → 新增"完成记录"并同步 GitHub（mock）。
        </BentoCard>
        <BentoCard className="col-span-12 md:col-span-5" title="表格/图像渲染" icon={<Images className="h-5 w-5" />}>
          生成 PNG/SVG 报表（mock URL 占位），直接嵌入 Notion。
        </BentoCard>
        <BentoCard className="col-span-12 md:col-span-5" title="GitHub 同步" icon={<GitBranch className="h-5 w-5" />}>
          PR/Issue 状态自动回写 Notion（演示数据）。
        </BentoCard>
        <BentoCard
          className="col-span-12 md:col-span-4"
          title="开源 & 自部署"
          icon={<ShieldCheck className="h-5 w-5" />}
          badge="Vercel 推荐"
        >
          开源仓库 + 一键部署（mock 链接）。
        </BentoCard>
        <BentoCard className="col-span-12 md:col-span-3" title="免费模板" icon={<Boxes className="h-5 w-5" />}>
          一键导入（mock 模板链接），含示例数据。
        </BentoCard>
      </div>
    </motion.section>
  );
}

function BentoCard({
  title,
  icon,
  badge,
  children,
  className,
}: {
  title: string;
  icon: React.ReactNode;
  badge?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div {...fadeIn} whileHover={{ scale: 1.04 }} className={className}>
      <Card className="h-full rounded-2xl">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              {icon}
              {title}
            </CardTitle>
            {badge ? <Badge variant="outline">{badge}</Badge> : null}
          </div>
          <CardDescription />
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground">{children}</div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function HowToStart() {
  return (
    <motion.section {...fadeIn} id="start" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
      <h2 className="text-2xl font-semibold">如何开始</h2>
      <p className="mt-2 text-muted-foreground">3 步完成接入，周报从此自动化（mock 数据）。</p>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <StepCard index={1} title="获取模板" desc="点击导入到你的 Notion Workspace（mock 链接）" />
        <StepCard index={2} title="选择运行方式" desc="快速：连接 Cloud；可控：自部署（Vercel）" />
        <StepCard index={3} title="启用自动化 & 嵌入报表" desc="完成项自动记录，渲染图片并嵌入页面（mock）" />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button size="lg">获取模板</Button>
        <Button variant="default" size="lg">
          <Cloud className="mr-1 h-4 w-4" />
          连接 Cloud
        </Button>
        <Button variant="ghost" size="lg">
          <Server className="mr-1 h-4 w-4" />
          自部署（Vercel）
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary" size="lg">
              <PlayCircle className="mr-1 h-4 w-4" />
              查看 Demo
            </Button>
          </DialogTrigger>
          <DemoDialogContent />
        </Dialog>
      </div>
    </motion.section>
  );
}

function StepCard({ index, title, desc }: { index: number; title: string; desc: string }) {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 font-semibold text-primary">
            {index}
          </div>
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
        <CardDescription>{desc}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-24 w-full rounded-md border bg-gradient-to-tr from-amber-500/10 via-blue-600/10 to-green-500/10" />
      </CardContent>
    </Card>
  );
}

function DemoImmersive() {
  return (
    <motion.section {...fadeIn} id="examples" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
      <div className="mb-4 flex items-center gap-2">
        <Badge variant="outline">沉浸式示例</Badge>
        <span className="text-sm text-muted-foreground">演示数据开关，无需连接 Notion</span>
      </div>
      <Card className="rounded-2xl">
        <CardHeader className="border-b">
          <CardTitle className="text-lg">示例 Notion 页面 + 报表卡片</CardTitle>
          <CardDescription>交互式演示：Issue 标记 Done → 新增记录 → 图片生成</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="h-64 w-full rounded-xl border bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950" />
        </CardContent>
        <CardFooter className="border-t">
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg">
                <PlayCircle className="mr-1 h-4 w-4" />
                试用演示数据
              </Button>
            </DialogTrigger>
            <DemoDialogContent />
          </Dialog>
        </CardFooter>
      </Card>
    </motion.section>
  );
}

function DemoDialogContent() {
  return (
    <DialogContent className="sm:max-w-3xl">
      <DialogHeader>
        <DialogTitle>交互式 Demo</DialogTitle>
        <DialogDescription>示例：Issue → Done → 记录新增 → 报表图片生成并展示（mock）</DialogDescription>
      </DialogHeader>
      <Tabs defaultValue="step1" className="mt-2">
        <TabsList>
          <TabsTrigger value="step1">1. 标记 Done</TabsTrigger>
          <TabsTrigger value="step2">2. 写入完成记录</TabsTrigger>
          <TabsTrigger value="step3">3. 渲染并嵌入</TabsTrigger>
        </TabsList>
        <TabsContent value="step1" className="mt-4">
          <Card>
            <CardHeader className="border-b">
              <CardTitle className="text-base">Issue 标记为 Done</CardTitle>
              <CardDescription>触发受控 webhook</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-40 rounded-md border bg-amber-500/10" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="step2" className="mt-4">
          <Card>
            <CardHeader className="border-b">
              <CardTitle className="text-base">动态数据库新增“完成记录”</CardTitle>
              <CardDescription>同时尝试同步 GitHub 状态</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-40 rounded-md border bg-green-500/10" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="step3" className="mt-4">
          <Card>
            <CardHeader className="border-b">
              <CardTitle className="text-base">生成 PNG/SVG 图片 URL</CardTitle>
              <CardDescription>可复制到 Notion Image / Embed 块</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-40 rounded-md border bg-blue-600/10" />
              <div className="mt-3 rounded-md border p-2 text-xs font-mono">
                https://cdn.example.com/report/weekly.png
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <div className="mt-4 flex items-center justify-end gap-2">
        <Button variant="secondary">复制图片 URL</Button>
        <Button className="inline-flex">
          嵌入到 Notion <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </DialogContent>
  );
}

function CloudVsSelf() {
  return (
    <motion.section {...fadeIn} id="compare" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
      <h2 className="text-2xl font-semibold">托管（Cloud） vs 自部署（Vercel）对比</h2>
      <p className="mt-2 text-muted-foreground">快速选择你需要的路径（mock 对比）</p>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="rounded-2xl">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">
                <Cloud className="mr-2 inline h-5 w-5" />
                托管 Cloud
              </CardTitle>
              <Badge>零运维</Badge>
            </div>
            <CardDescription>受控自动化（固定 webhook 行为）、即时渲染、按需配额</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
              <li>默认日志保留期（示例：30 天）</li>
              <li>事件最小化字段，图片缓存策略</li>
              <li>适合快速试用与小团队</li>
            </ul>
          </CardContent>
          <CardFooter className="border-t">
            <Button>
              <Cloud className="mr-1 h-4 w-4" />
              连接我们的 Cloud
            </Button>
          </CardFooter>
        </Card>
        <Card id="selfhost" className="rounded-2xl">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">
                <Server className="mr-2 inline h-5 w-5" />
                自部署（Vercel 推荐）
              </CardTitle>
              <Badge variant="outline">可定制</Badge>
            </div>
            <CardDescription>源码可改、数据完全自管、适合企业/合规需求</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="rounded-xl border">
              <table className="table-fixed w-full text-sm">
                <thead>
                  <tr className="text-left">
                    <th className="p-3">项</th>
                    <th className="p-3">Cloud</th>
                    <th className="p-3">自部署</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3">易用性</td>
                    <td className="p-3">开箱即用</td>
                    <td className="p-3">稍有门槛</td>
                  </tr>
                  <tr>
                    <td className="p-3">可定制</td>
                    <td className="p-3">较少</td>
                    <td className="p-3">完全可控</td>
                  </tr>
                  <tr>
                    <td className="p-3">隐私</td>
                    <td className="p-3">受控策略</td>
                    <td className="p-3">数据主权</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
          <CardFooter className="border-t">
            <div className="flex flex-wrap gap-2">
              <Button variant="default">
                <Cloud className="mr-1 h-4 w-4" />
                连接 Cloud
              </Button>
              <Button variant="ghost">
                <Server className="mr-1 h-4 w-4" />
                自部署（Vercel）
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </motion.section>
  );
}

function Scenarios() {
  return (
    <motion.section {...fadeIn} id="scenarios" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
      <h2 className="text-2xl font-semibold">场景与价值</h2>
      <Tabs defaultValue="team" className="mt-6">
        <TabsList>
          <TabsTrigger value="team">小团队</TabsTrigger>
          <TabsTrigger value="pmo">PMO</TabsTrigger>
          <TabsTrigger value="eng">工程团队</TabsTrigger>
        </TabsList>
        <TabsContent value="team" className="mt-6">
          <ScenarioCard title="PR 合并自动标注 Done" benefit="周报图表自动生成，节省对齐时间（mock）" />
        </TabsContent>
        <TabsContent value="pmo" className="mt-6">
          <ScenarioCard title="统一模板与仪表盘" benefit="周会直接导出复盘报告（mock）" />
        </TabsContent>
        <TabsContent value="eng" className="mt-6">
          <ScenarioCard title="GitHub 与 Notion 状态一致" benefit="减少手动同步与错误（mock）" />
        </TabsContent>
      </Tabs>
    </motion.section>
  );
}

function ScenarioCard({ title, benefit }: { title: string; benefit: string }) {
  return (
    <Card className="rounded-2xl">
      <CardHeader className="border-b">
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{benefit}</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="h-28 w-full rounded-md border bg-gradient-to-tr from-blue-600/10 via-amber-500/10 to-green-500/10" />
      </CardContent>
      <CardFooter className="border-t">
        <Button variant="secondary" size="sm">
          <BookOpen className="mr-1 h-4 w-4" />
          查看案例
        </Button>
      </CardFooter>
    </Card>
  );
}

function Testimonials() {
  return (
    <motion.section {...fadeIn} className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-2xl font-semibold">客户评价</h2>
      <p className="mt-2 text-muted-foreground">来自不同团队的真实反馈（mock）</p>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <TestimonialCard
          quote="“两天上线，周报自动化，不再手动对账。”"
          name="某产品主管"
          role="小型产品团队"
          initials="PM"
        />
        <TestimonialCard
          quote="“GitHub 与 Notion 状态一致，复盘提速明显。”"
          name="工程负责人"
          role="工程团队"
          initials="EN"
        />
        <TestimonialCard quote="“模板与自动化可直接套用，降低推进成本。”" name="PMO 成员" role="PMO" initials="PO" />
      </div>
    </motion.section>
  );
}

function TestimonialCard({
  quote,
  name,
  role,
  initials,
}: {
  quote: string;
  name: string;
  role: string;
  initials: string;
}) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="pt-6">
        <blockquote className="text-sm text-muted-foreground">{quote}</blockquote>
        <div className="mt-4 flex items-center gap-3">
          <Avatar>
            <AvatarImage src="" alt="" />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <div className="font-medium">{name}</div>
            <div className="text-muted-foreground">{role}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function FAQ() {
  return (
    <motion.section {...fadeIn} className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-2xl font-semibold mb-8">FAQ</h2>
      <Accordion type="single" collapsible className="w-full divide-y rounded-2xl border bg-card">
        <AccordionItem value="item-1" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            How is this different from a regular Notion template?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            It's not just a static template. It comes with built-in automation. With webhooks, you can automatically
            sync GitHub issues/PRs, generate live charts, and turn Notion into a real project management hub.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            Can I just use it as a pure Notion template?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            Yes. If you only want a structured project management setup, you can use it purely as a Notion template
            without any backend. But you'll miss out on automations like live syncing and charts.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            Do I have to use your Cloud? Can I self-host?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            You're free to choose. It's fully open source — deploy to Vercel with one click or host it in your own
            environment.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            Do I need to know how to code?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            Not at all. You can start with the ready-to-use template and our hosted Cloud service. If you're more
            technical, you can customize and self-host as you like.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            What integrations are supported?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            Right now, GitHub PRs and Issues are supported. We're working on expanding to more tools over time.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-6" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            How does the automation actually work?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            We provide webhook services. When an issue is closed or a PR is merged, the status updates in Notion
            automatically — no manual work required.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-7" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            What about data security?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            You can fully self-host so nothing leaves your environment. If you use our Cloud, we only handle the sync
            data needed for automation.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-8" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            How does this save me money compared to Notion or Linear?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            Notion's GitHub sync is locked behind their Business plan. Linear's free plan only allows 250 issues and
            comes with limits. Our solution is open source with optional paid hosting, so you don't need to get stuck
            paying for expensive upgrades.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-9" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            Who is this for?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            Teams who want to manage projects in Notion but crave Linear-style workflows. Perfect for dev and product
            teams who want the best of both worlds.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-10" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            Is the template really free?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            Yes. The template is free, and the backend is open source. You can use our hosted version or deploy it
            yourself.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-11" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            Does it include AI features?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            Yes. With AI analytics, you can generate insights and summaries directly from your charts and reports.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-12" className="px-4 md:px-6">
          <AccordionTrigger className="py-5 text-base md:text-lg font-semibold no-underline">
            What's next on the roadmap?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-7 md:text-base">
            We're planning more workflow integrations (like Jira, Linear API), richer reporting, and more flexible
            webhook options.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </motion.section>
  );
}

function TechResources() {
  return (
    <motion.section {...fadeIn} id="docs" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
      <h2 className="text-2xl font-semibold">技术资源与文档入口</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="rounded-2xl">
          <CardHeader className="border-b">
            <CardTitle className="text-base">
              <Github className="mr-2 inline h-4 w-4" />
              GitHub 仓库
            </CardTitle>
            <CardDescription>开源代码与 issue 追踪（mock）</CardDescription>
          </CardHeader>
          <CardFooter className="border-t">
            <Button variant="secondary">
              <Github className="mr-1 h-4 w-4" />
              打开仓库
            </Button>
          </CardFooter>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader className="border-b">
            <CardTitle className="text-base">
              <Server className="mr-2 inline h-4 w-4" />
              Deploy to Vercel
            </CardTitle>
            <CardDescription>一键部署（推荐 Vercel，mock）</CardDescription>
          </CardHeader>
          <CardFooter className="border-t">
            <Button variant="ghost">
              <Server className="mr-1 h-4 w-4" />
              部署
            </Button>
          </CardFooter>
        </Card>
        <Card className="rounded-2xl md:col-span-1 md:row-span-1">
          <CardHeader className="border-b">
            <CardTitle className="text-base">
              <Table2 className="mr-2 inline h-4 w-4" />
              Webhook & 环境变量
            </CardTitle>
            <CardDescription>POST /webhook · NOTION_TOKEN / WEBHOOK_SECRET / IMAGE_STORAGE_URL（mock）</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <pre className="overflow-auto rounded-lg border bg-muted p-4 text-xs">{`
POST /webhook
{"issue_id","event_type","timestamp","actor","changes"}

env:
NOTION_TOKEN=...
WEBHOOK_SECRET=...
IMAGE_STORAGE_URL=...
`}</pre>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
}

function SocialProof() {
  return (
    <motion.section {...fadeIn} className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-2xl font-semibold">信任与社会证明</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="rounded-2xl">
          <CardContent className="pt-6">
            <blockquote className="text-sm text-muted-foreground">
              “模板清晰、自动化省心，我们的小团队两天上线（mock）。”
            </blockquote>
            <div className="mt-4 flex items-center gap-3">
              <Avatar>
                <AvatarImage src="" alt="" />
                <AvatarFallback>PM</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <div className="font-medium">某产品主管</div>
                <div className="text-muted-foreground">小型产品团队</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="pt-6">
            <blockquote className="text-sm text-muted-foreground">
              “GitHub 状态与 Notion 一致，周报自动生成，减少对齐（mock）。”
            </blockquote>
            <div className="mt-4 flex items-center gap-3">
              <Avatar>
                <AvatarImage src="" alt="" />
                <AvatarFallback>EN</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <div className="font-medium">工程负责人</div>
                <div className="text-muted-foreground">工程团队</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-sm">
              <Github className="h-4 w-4" /> 开源（MIT）
            </div>
            <div className="mt-2 text-xs text-muted-foreground">欢迎贡献者参与 · Star 占位（mock）</div>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div>
            <div className="inline-flex items-center gap-2 font-semibold">
              <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20">
                <Sparkles className="h-4 w-4" />
              </span>
              LinearNotion
            </div>
            <p className="mt-3 text-sm text-muted-foreground">A supercharged Notion template with automation.</p>
          </div>
          <div>
            <div className="text-sm font-medium">Resources</div>
            <ul className="mt-3 space-y-2">
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#docs">Docs</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="https://github.com/">GitHub</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#">Privacy Policy</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#">Contact</Link>
                </Button>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-medium">Product</div>
            <ul className="mt-3 space-y-2">
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#examples">Examples</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#compare">Compare</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#start">Start</Link>
                </Button>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-medium">Actions</div>
            <ul className="mt-3 space-y-2">
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#start">Get the template</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#">Deploy to Vercel</Link>
                </Button>
              </li>
              <li>
                <Button asChild variant="link" className="h-auto p-0 text-sm text-muted-foreground">
                  <Link href="#">Contact</Link>
                </Button>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} LinearNotion · MIT License</div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <span className="text-muted-foreground">|</span>
            <Button asChild variant="link" className="h-auto p-0 text-xs text-muted-foreground">
              <Link href="#" className="flex items-center gap-1">
                <Github className="h-3 w-3" />
                GitHub
              </Link>
            </Button>
            <span className="text-muted-foreground">|</span>
            <Button asChild variant="link" className="h-auto p-0 text-xs text-muted-foreground">
              <Link href="#">Contact</Link>
            </Button>
          </div>
        </div>
      </div>
      </footer>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"system" | "light" | "dark">(() => {
    if (typeof window === "undefined") return "system";
    const saved = window.localStorage.getItem("ln-theme");
    return (saved as "system" | "light" | "dark") || "system";
  });

  useEffect(() => {
    const root = document.documentElement;
    const apply = (t: "system" | "light" | "dark") => {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const effective = t === "system" ? (prefersDark ? "dark" : "light") : t;
      if (effective === "dark") root.classList.add("dark");
      else root.classList.remove("dark");
      window.localStorage.setItem("ln-theme", t);
    };
    apply(theme);
  }, [theme]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      setTheme((t) => (t === "system" ? "system" : t));
    };
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  function cycleTheme() {
    setTheme((prev) => (prev === "system" ? "light" : prev === "light" ? "dark" : "system"));
  }

  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Laptop;
  const label = theme === "light" ? "Light" : theme === "dark" ? "Dark" : "System";

  return (
    <Button variant="outline" size="sm" onClick={cycleTheme} className="h-7 gap-1 px-2">
      <Icon className="h-3.5 w-3.5" />
      <span className="sr-only">Toggle theme</span>
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}
