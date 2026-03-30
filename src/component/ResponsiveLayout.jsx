import React, { useState } from 'react';
import { Container, Row, Col, Nav, Button, Offcanvas } from 'react-bootstrap';
import { LuPanelLeftOpen } from 'react-icons/lu';
import 'bootstrap/dist/css/bootstrap.min.css';

const ResponsiveLayout = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleCloseOffcanvas = () => setShowOffcanvas(false);
  const handleShowOffcanvas = () => setShowOffcanvas(true);

  // Sidebar content component (reusable)
  const SidebarContent = () => (
    <div className="sidebar-content">
      <Nav className="flex-column">
        <Nav.Link href="#home" className="text-dark">Home</Nav.Link>
        <Nav.Link href="#features" className="text-dark">Features</Nav.Link>
        <Nav.Link href="#pricing" className="text-dark">Pricing</Nav.Link>
        <Nav.Link href="#about" className="text-dark">About</Nav.Link>
        <Nav.Link href="#contact" className="text-dark">Contact</Nav.Link>
      </Nav>
    </div>
  );

  return (
    <Container fluid className="vh-100">
      {/* Header with toggle button for mobile */}
      <div className="bg-light p-3 mb-3 border-bottom">
        <Button 
          variant="outline-secondary" 
          onClick={handleShowOffcanvas}
          className="d-lg-none"
        >
          <LuPanelLeftOpen size={24} />
        </Button>
        <h2 className="d-inline-block ms-3">My App</h2>
      </div>

      {/* Main layout */}
      <Row className="h-100 g-0">
        {/* Sidebar for wide screens */}
        <Col 
          lg={3} 
          className={`d-none d-lg-block border-end bg-light ${sidebarCollapsed ? 'collapsed' : ''}`}
          style={{ 
            transition: 'all 0.3s ease',
            width: sidebarCollapsed ? '60px' : 'auto'
          }}
        >
          <div className="d-flex justify-content-end p-2">
            <Button 
              variant="link" 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-muted"
            >
              {sidebarCollapsed ? '→' : '←'}
            </Button>
          </div>
          {!sidebarCollapsed ? (
            <SidebarContent />
          ) : (
            <div className="text-center mt-3">
              <Nav className="flex-column">
                <Nav.Link href="#home" className="text-dark">🏠</Nav.Link>
                <Nav.Link href="#features" className="text-dark">⚡</Nav.Link>
                <Nav.Link href="#pricing" className="text-dark">💰</Nav.Link>
                <Nav.Link href="#about" className="text-dark">ℹ️</Nav.Link>
              </Nav>
            </div>
          )}
        </Col>

        {/* Main content area */}
        <Col lg={sidebarCollapsed ? 9 : 9} className="p-4">
          <div className="bg-white p-4 rounded shadow-sm">
            <h3>Main Content Panel</h3>
            <p>
              This is the main content area. Resize your browser window to see 
              the responsive behavior. When the window width is greater than 992px,
              the sidebar appears on the left. When it's smaller, you'll see a 
              panel open icon instead.
            </p>
            <p>
              You can also collapse the sidebar on wide screens using the toggle 
              button in the top-right corner of the sidebar.
            </p>
            <Button variant="primary">Sample Action</Button>
          </div>
        </Col>
      </Row>

      {/* Offcanvas for mobile screens */}
      <Offcanvas show={showOffcanvas} onHide={handleCloseOffcanvas} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <SidebarContent />
        </Offcanvas.Body>
      </Offcanvas>

      {/* Custom CSS for transitions */}
      <style jsx>{`
        @media (min-width: 992px) {
          .sidebar-content {
            padding: 1rem;
          }
          .collapsed .sidebar-content {
            display: none;
          }
        }
      `}</style>
    </Container>
  );
};

export default ResponsiveLayout;