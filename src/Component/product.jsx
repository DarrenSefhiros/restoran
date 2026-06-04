import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap';

export default function product() {
  return (
   <div className="container">
  <div className="input-group inputGroup mt-4 w-100">
    <input 
      type="text" 
      id="searchInput" 
      className="form-control" 
      placeholder="🔍 Cari nama makanan..." 
      aria-label="Cari nama makanan"
    />
  </div>
    <div>
      <Container id="Menu" className="mt-20 mb-5">
        <Row xs={1} md={3} lg={4} className="g-4">
          <Col>
     <Card className="h-100 shadow-sm rounded-4 transition-all duration-50 hover:scale-105 hover:shadow-md overflow-hidden">
        <div style={{ height: '200px',  overflow: 'hidden'}}>
          <Card.Img 
            variant="top" 
            src="https://static.vecteezy.com/system/resources/thumbnails/019/023/611/small_2x/front-view-tasty-meat-burger-with-cheese-and-salad-free-photo.jpg" 
            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
          />
        </div>
        
        <Card.Body className="d-flex flex-column p-4">
          <Card.Title className="fw-bold fs-5 mb-1">Burger Spesial</Card.Title>
          <Card.Text className="text-muted small flex-grow-1 mb-4">
            Burger premium dengan daging sapi juicy, keju meleleh, sayuran segar, dan saus rahasia yang lezat.
          </Card.Text>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center border rounded-3 px-2 py-1 bg-light">
              <button className="btn btn-sm p-0 border-0 text-muted fw-bold" style={{ width: '20px' }}>−</button>
              <span className="mx-3 fw-semibold small">1</span>
              <button className="btn btn-sm p-0 border-0 text-success fw-bold hover:bg-blue-500" style={{ width: '20px' }}>+</button>
            </div>
            <div className="fw-bold text-secondary fs-6">
              Rp 30.000
            </div>
          </div>
          <button className="btn w-100 py-2 fw-semibold text-white d-flex align-items-center justify-content-center gap-2" style={{ backgroundColor: '#3554dc', borderRadius: '10px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-cart-plus" viewBox="0 0 16 16">
              <path d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z"/>
              <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 1H2.89l-.405-1.621A.5.5 0 0 0 2 0H.5zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
            </svg>
            Beli
          </button>
        </Card.Body>
      </Card>
          </Col>
          <Col>
            <Card className="h-100 shadow-sm rounded-4 transition-all duration-50 hover:scale-105 hover:shadow-md overflow-hidden">
              <div style={{ height: '200px'}}>
                <Card.Img 
                  variant="top" 
                  src="https://wallpapers.com/images/hd/pizza-pictures-bdwo87aqbqoaj5sj.jpg" 
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold fs-5">Pizza Italia</Card.Title>
                <Card.Text className="text-muted small">
                  Pizza tipis khas Italia dengan topping keju mozzarella melimpah, pepperoni sapi, dan saus tomat buatan sendiri.
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center border rounded-3 px-2 py-1 bg-light">
              <button className="btn btn-sm p-0 border-0 text-muted fw-bold" style={{ width: '20px' }}>−</button>
              <span className="mx-3 fw-semibold small">1</span>
              <button className="btn btn-sm p-0 border-0 text-success fw-bold" style={{ width: '20px' }}>+</button>
            </div>
            <div className="fw-bold text-secondary fs-6">
              Rp 30.000
            </div>
          </div>
          <button className="btn w-100 py-2 fw-semibold text-white d-flex align-items-center justify-content-center gap-2" style={{ backgroundColor: '#3554dc', borderRadius: '10px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-cart-plus" viewBox="0 0 16 16">
              <path d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z"/>
              <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 1H2.89l-.405-1.621A.5.5 0 0 0 2 0H.5zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
            </svg>
            Beli
          </button>
              </Card.Body>
            </Card>
          </Col>
  
          <Col>
            <Card className="h-100 shadow-sm rounded-4 transition-all duration-50 hover:scale-105 hover:shadow-md overflow-hidden">
              <div style={{ height: '200px'}}>
                <Card.Img 
                  variant="top" 
                  src="https://asset-a.grid.id/crop/0x0:0x0/x/photo/2023/02/04/cara-membuat-kentang-goreng-reny-20230204071836.jpg" 
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold fs-5 text-">Kentang Goreng Renyah</Card.Title>
                <Card.Text className="text-muted small">
                  Kentang goreng potongan tebal yang digoreng hingga keemasan, renyah di luar dan lembut di dalam.
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center border rounded-3 px-2 py-1 bg-light">
              <button className="btn btn-sm p-0 border-0 text-muted fw-bold" style={{ width: '20px' }}>−</button>
              <span className="mx-3 fw-semibold small">1</span>
              <button className="btn btn-sm p-0 border-0 text-success fw-bold" style={{ width: '20px' }}>+</button>
            </div>
            <div className="fw-bold text-secondary fs-6">
              Rp 30.000
            </div>
          </div>
          <button className="btn w-100 py-2 fw-semibold text-white d-flex align-items-center justify-content-center gap-2" style={{ backgroundColor: '#3554dc', borderRadius: '10px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-cart-plus" viewBox="0 0 16 16">
              <path d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z"/>
              <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 1H2.89l-.405-1.621A.5.5 0 0 0 2 0H.5zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
            </svg>
            Beli
          </button>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100 shadow-sm rounded-4 transition-all duration-50 hover:scale-105 hover:shadow-md overflow-hidden">
              <div style={{ height: '200px'}}>
                <Card.Img 
                  variant="top" 
                  src="https://asset-a.grid.id/crop/0x0:0x0/x/photo/2023/02/04/cara-membuat-kentang-goreng-reny-20230204071836.jpg" 
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold fs-5">French Fries Jumbo</Card.Title>
                <Card.Text className="text-muted small">
                  Porsi besar kentang goreng berkualitas tinggi, sangat cocok dinikmati bersama teman atau keluarga.
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center border rounded-3 px-2 py-1 bg-light">
              <button className="btn btn-sm p-0 border-0 text-muted fw-bold" style={{ width: '20px' }}>−</button>
              <span className="mx-3 fw-semibold small">1</span>
              <button className="btn btn-sm p-0 border-0 text-success fw-bold" style={{ width: '20px' }}>+</button>
            </div>
            <div className="fw-bold text-secondary fs-6">
              Rp 30.000
            </div>
          </div>
          <button className="btn w-100 py-2 fw-semibold text-white d-flex align-items-center justify-content-center gap-2" style={{ backgroundColor: '#3554dc', borderRadius: '10px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-cart-plus" viewBox="0 0 16 16">
              <path d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z"/>
              <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 1H2.89l-.405-1.621A.5.5 0 0 0 2 0H.5zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
            </svg>
            Beli
          </button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
  
        </div>
</div>
  )
}
