"use client";

import { Button } from "@/components/ui/button";
import { Zap, Github, FileText, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="font-bold text-lg mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              linear-notion
            </div>
            <p className="text-sm text-muted-foreground">
              把 Notion 变成可治理的工程中枢
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">产品</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#product" className="hover:text-foreground transition-colors">功能特性</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">定价方案</a></li>
              <li><a href="#demo" className="hover:text-foreground transition-colors">Demo 演示</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">开发者</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="https://github.com" className="hover:text-foreground transition-colors flex items-center gap-1">
                <Github className="w-4 h-4" />
                GitHub
              </a></li>
              <li><a href="#docs" className="hover:text-foreground transition-colors flex items-center gap-1">
                <FileText className="w-4 h-4" />
                文档
              </a></li>
              <li><a href="#api" className="hover:text-foreground transition-colors">API 参考</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">联系</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="mailto:contact@example.com" className="hover:text-foreground transition-colors flex items-center gap-1">
                <Mail className="w-4 h-4" />
                联系我们
              </a></li>
              <li><a href="#privacy" className="hover:text-foreground transition-colors">隐私政策</a></li>
              <li><a href="#terms" className="hover:text-foreground transition-colors">服务条款</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 linear-notion · MIT License
          </p>
          <div className="flex gap-3">
            <Button>获取免费模板</Button>
            <Button variant="secondary">
              <Github className="mr-2 w-4 h-4" />
              部署到 Vercel
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
