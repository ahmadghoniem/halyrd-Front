import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/utils"
import { Github, Heart } from "lucide-react"
import React from "react"

interface FooterProps {
  className?: string
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <Card className={cn("flex-1 py-2", className)}>
      <CardContent className="flex flex-1 flex-col justify-between px-3 pt-0 text-xs font-medium">
        <div className="text-muted-foreground flex justify-between text-sm">
          <div className="flex flex-1 items-center justify-between pb-1 text-base">
            <div className="flex items-center gap-1">
              <span>Made with</span>
              <Heart className="text-primary fill-primary h-4 w-4" />
              <span>for traders</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/ahmadghoniem/Rewynd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                  title="GitHub"
                >
                  <Github className="h-4 w-4 fill-current" />
                </a>
                <a
                  href="https://x.com/ghoniemcodes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                  title="X (Twitter)"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <Separator orientation="horizontal" className="mb-2" />
        <div>
          <span>
            © 2025 Rewynd— Not affiliated with FxReplay and intended solely for educational
            practice, not financial guidance.
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export default Footer
