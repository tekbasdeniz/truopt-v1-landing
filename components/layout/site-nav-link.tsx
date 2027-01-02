import NextLink from "next/link"
import { Link } from "@/i18n/navigation"
import type { ReactNode } from "react"

type SiteNavLinkProps = {
    href: string
    className: string
    children: ReactNode
    onClick?: () => void
}

export default function SiteNavLink({ href, ...props }: SiteNavLinkProps) {
    // The blog is English-only. Localizing its URL adds a redirect via /tr/blog.
    if (href === "/blog") {
        return <NextLink href={href} prefetch={false} {...props} />
    }

    return <Link href={href as any} prefetch={false} {...props} />
}
