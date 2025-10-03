type SocialIconProps = {
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    href: string;
    label: string;
};

const SocialIcon = ({ icon: Icon, href, label }: SocialIconProps) => {
    return (
        <a
            href={href}
            className="text-muted-foreground hover:text-foreground focus-visible:ring-primary rounded transition focus-visible:ring-2 focus-visible:outline-none"
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
        >
            <Icon />
        </a>
    );
};

export default SocialIcon;
