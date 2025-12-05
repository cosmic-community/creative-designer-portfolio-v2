export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="border-t border-gray-200 bg-white mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-600">
          <p>© {currentYear} Creative Designer Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}