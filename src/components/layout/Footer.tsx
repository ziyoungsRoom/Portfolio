import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="py-12">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-2 text-sm text-text-muted md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Bang Jiyoung</p>
          <p className="text-text-subtle">Built with Next.js · Pretendard</p>
        </div>
      </Container>
    </footer>
  );
}
