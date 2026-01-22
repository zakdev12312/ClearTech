const Footer = () => {
  return (
    <footer className="py-10 border-t border-border bg-surface/30">
      <div className="container px-4">
        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Operated under the infrastructure, oversight, and support of{" "}
            <span className="text-foreground">Vectura One</span>.
          </p>
          
          <p className="text-xs text-muted-foreground/70">
            This platform is parentally overseen.
          </p>
          
          <p className="text-xs text-muted-foreground/50">
            © {new Date().getFullYear()} ClearTech
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
