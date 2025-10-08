export function PageFooter() {
  return (
    <footer className="w-full py-6">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Panaganti Rohit. All rights reserved.</p>
      </div>
    </footer>
  );
}
