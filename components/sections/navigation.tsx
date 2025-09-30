"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : ""
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="text-xl font-bold flex items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <Zap className="w-6 h-6" />
            linear-notion
          </motion.div>
          
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#product" className="hover:text-primary transition-colors">产品</a>
            <a href="#demo" className="hover:text-primary transition-colors">Demo</a>
            <a href="#cloud" className="hover:text-primary transition-colors">Cloud</a>
            <a href="#deploy" className="hover:text-primary transition-colors">自部署</a>
            <a href="#docs" className="hover:text-primary transition-colors">文档</a>
            <a href="https://github.com" className="hover:text-primary transition-colors">GitHub</a>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">查看 Demo</Button>
            <Button size="sm">获取模板</Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
