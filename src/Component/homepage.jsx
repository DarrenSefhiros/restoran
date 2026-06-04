import React from 'react'
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import InputGroup from 'react-bootstrap/InputGroup';
import { Nav } from 'react-bootstrap';
import Carousel from 'react-bootstrap/Carousel';
import { Container, Row, Col, Card } from 'react-bootstrap';

export const homepage = () => {
  return (
    <div>

      <Carousel data-bs-theme="dark">
        <Carousel.Item>
          <img
            className="d-block w-100" style={{ height: '500px', ObjectFit: 'cover' }}
            src="https://tse2.mm.bing.net/th/id/OIP.o_ugoPK1x_uJI2QYo7ymoAHaE7?r=0&w=509&h=339&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="First slide"
          />
          <Carousel.Caption>
            <h5>Rendang</h5>
            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100" style={{ height: '500px', ObjectFit: 'cover' }}
            src="https://th.bing.com/th/id/OIP.T03aJagv5g4JwoG0Di4gFwHaEb?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Second slide"
          />
          <Carousel.Caption>
            <h5>Second slide label</h5>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100" style={{ height: '500px', ObjectFit: 'cover' }}
            src="https://cdn.pixabay.com/photo/2022/08/29/17/44/burger-7419420_1280.jpg"
            alt="Third slide"
          />
          <Carousel.Caption>
            <h5>Third slide label</h5>
            <p>
              Praesent commodo cursus magna, vel scelerisque nisl consectetur.
            </p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
      <div className="mt-4">

      <Row>
        <Col xs={3}><img src="https://th.bing.com/th/id/R.0e9e3cc46d7db7d227a63a0d2d1947ed?rik=XAYUTZdpJjPo7A&riu=http%3a%2f%2f4.bp.blogspot.com%2f-mQHZxqV0tPY%2fT5_cSthZNeI%2fAAAAAAAAAWc%2fQH8E0mxPDsc%2fs1600%2frestoran%2bmewah.jpg&ehk=fmANI%2fWgebYi%2fGNXMIO6VGER1TC9E7T9fLafKt9cEao%3d&risl=&pid=ImgRaw&r=0" alt="" className="mt- w-70 mx-10" style={{ borderRadius: "10px" }} /></Col>
          
        <Col xs={7}><h1 className="text-left text-nowrap mx-10">Selamat Datang di Restoran Rumah Makan</h1>
          <p className="text-left mx-10 mt-10">Restoran Mini Course telah berdiri sejak tahun 1999 hingga saat ini. Kami bergerak dibagian mengelola makanan bintang lima dengan harga yang merakyat, dimana alasan untuk mendirikan rumah makan ini karena seiring perkembangan jaman kebanyakan orang menginginkan makanan mewah dengan harga yang terjangkau.</p>
        </Col>
        
      </Row>
   <div>
    <Container id="Menu" className="mt-20 mb-5">
      <h1 className="fw-bold mb-4 text-center" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
        Daftar Menu
      </h1> <br />
      <Row xs={1} md={3} lg={4} className="g-4">
        <Col>
          <Card className="h-100 shadow-sm border-0 transition-all duration-200 hover:scale-105 hover:shadow-md">
            <div style={{ height: '200px', overflow: 'hidden' }}>
              <Card.Img 
                variant="top" 
                src="https://static.vecteezy.com/system/resources/thumbnails/019/023/611/small_2x/front-view-tasty-meat-burger-with-cheese-and-salad-free-photo.jpg" 
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
            </div>
            <Card.Body className="">
              <Card.Title className="fw-bold fs-5">Burger Spesial</Card.Title>
              <Card.Text className="text-muted small">
                Burger premium dengan daging sapi juicy, keju meleleh, sayuran segar, dan saus rahasia yang lezat.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100 shadow-sm border-0 transition-all duration-200 hover:scale-105 hover:shadow-md">
            <div style={{ height: '200px', overflow: 'hidden' }}>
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
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="h-100 shadow-sm border-0 transition-all duration-200 hover:scale-105 hover:shadow-md">
            <div style={{ height: '200px', overflow: 'hidden' }}>
              <Card.Img 
                variant="top" 
                src="https://asset-a.grid.id/crop/0x0:0x0/x/photo/2023/02/04/cara-membuat-kentang-goreng-reny-20230204071836.jpg" 
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
            </div>
            <Card.Body>
              <Card.Title className="fw-bold fs-5">Kentang Goreng Renyah</Card.Title>
              <Card.Text className="text-muted small">
                Kentang goreng potongan tebal yang digoreng hingga keemasan, renyah di luar dan lembut di dalam.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100 shadow-sm border-0 transition-all duration-200 hover:scale-105 hover:shadow-md">
            <div style={{ height: '200px', overflow: 'hidden' }}>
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
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>

      </div>
      </div>
    </div>
  );
}

export default homepage