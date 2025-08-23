import React from 'react';
import { 
  CurrencyDollarIcon, 
  UsersIcon, 
  PaintBrushIcon,
  StarIcon 
} from '@heroicons/react/24/outline';
import { useFeaturedProducts } from '../hooks/use-products';
import LoadingSpinner from '../components/LoadingSpinner.tsx';

const Home: React.FC = () => {
  const { data: featuredProducts, isLoading: productsLoading } = useFeaturedProducts(6);

  // Sample artist data for featured artists section
  const featuredArtists = [
    {
      id: 1,
      name: "Elena Ramirez",
      description: "Elena's vibrant canvases capture the essence of nature.",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "David Chen",
      description: "David's sculptures blend modern and traditional techniques.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Sophia Dubois",
      description: "Sophia's digital art explores the intersection of technology and creativity.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face"
    }
  ];

  // Sample testimonials
  const testimonials = [
    {
      id: 1,
      name: "Isabella Rossi",
      date: "2023-01-15",
      rating: 5,
      content: "Artisan has been a game-changer for my career. I've connected with collectors from around the world and my art is now reaching a wider audience than ever before.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Ethan Carter",
      date: "2023-02-20",
      rating: 5,
      content: "The platform is incredibly user-friendly and the support team is always there to help. I've seen a significant increase in sales since joining Artisan.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Olivia Lee",
      date: "2023-03-25",
      rating: 5,
      content: "I love the community aspect of Artisan. It's inspiring to see other artists' work and connect with fellow creatives. The platform has helped me grow both professionally and personally.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face"
    }
  ];

  const StarRating: React.FC<{ rating: number }> = () => {
    return (
      <div className="rating-stars">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="star-filled">
            <StarIcon className="w-5 h-5 fill-current" />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-light-slate">
      <div className="container-main">
        <div className="content-wrapper">
          <div className="content-container">
            {/* Hero Section */}
            <div className="container-query">
              <div className="container-responsive-padding">
                <div 
                  className="hero-background-responsive bg-gradient-overlay"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&h=600&fit=crop")`
                  }}
                >
                  <div className="hero-content">
                    <h1 className="heading-hero-responsive">
                      Art for Everyone, By Everyone
                    </h1>
                    <h2 className="subheading-hero-responsive">
                      Discover unique art from emerging and established artists. Start your collection or launch your career today.
                    </h2>
                  </div>
                  <button className="btn-primary-large">
                    <span className="truncate">Explore Art</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Featured Artists Section */}
            <h2 className="heading-section">Featured Artists</h2>
            <div className="flex overflow-y-auto scrollbar-hide">
              <div className="grid-artist-cards">
                {featuredArtists.map((artist) => (
                  <div key={artist.id} className="artist-card">
                    <div 
                      className="image-aspect-square"
                      style={{ backgroundImage: `url("${artist.image}")` }}
                    />
                    <div className="artist-card-content">
                      <p className="text-card-title">{artist.name}</p>
                      <p className="text-card-description">{artist.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Art Section */}
            <h2 className="heading-section">Trending Art</h2>
            {productsLoading ? (
              <div className="flex justify-center p-4">
                <LoadingSpinner size="large" />
              </div>
            ) : (
              <div className="grid-auto-fit">
                {featuredProducts?.slice(0, 6).map((product) => (
                  <div key={product.id} className="flex flex-col gap-3">
                    <div 
                      className="image-aspect-square"
                      style={{ backgroundImage: `url("${product.images?.[0] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'}")` }}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Start Selling Today Section */}
            <h2 className="heading-section">Start Selling Today</h2>
            <div className="flex flex-col gap-10 px-4 py-10 container-query">
              <div className="flex flex-col gap-4">
                <h1 className="heading-large-responsive">
                  Empowering Artists
                </h1>
                <p className="text-description">Join a community of creators and take control of your artistic journey.</p>
              </div>
              <div className="grid-auto-fit-no-padding">
                <div className="card-feature">
                  <div className="text-primary">
                    <CurrencyDollarIcon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-card-subtitle">Monetize Your Passion</h2>
                    <p className="text-card-description">Turn your artistic talent into a sustainable career with our platform.</p>
                  </div>
                </div>
                <div className="card-feature">
                  <div className="text-primary">
                    <UsersIcon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-card-subtitle">Connect with Collectors</h2>
                    <p className="text-card-description">Reach a global audience of art enthusiasts and build lasting relationships.</p>
                  </div>
                </div>
                <div className="card-feature">
                  <div className="text-primary">
                    <PaintBrushIcon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-card-subtitle">Showcase Your Unique Style</h2>
                    <p className="text-card-description">Express your creativity and share your vision with the world.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Artist Success Stories */}
            <h2 className="heading-section">Artist Success Stories</h2>
            <div className="flex flex-col gap-8 overflow-x-hidden bg-light-slate p-4">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-header">
                    <div 
                      className="image-profile-small"
                      style={{ backgroundImage: `url("${testimonial.avatar}")` }}
                    />
                    <div className="testimonial-meta">
                      <p className="testimonial-name">{testimonial.name}</p>
                      <p className="testimonial-date">{testimonial.date}</p>
                    </div>
                  </div>
                  <StarRating rating={testimonial.rating} />
                  <p className="testimonial-content">{testimonial.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="flex justify-center">
          <div className="flex max-w-[960px] flex-1 flex-col">
            <footer className="footer-main container-query">
              <div className="footer-links">
                <a className="footer-link" href="#">Support</a>
                <a className="footer-link" href="#">FAQs</a>
                <a className="footer-link" href="#">Terms of Service</a>
                <a className="footer-link" href="#">Privacy Policy</a>
              </div>
              <div className="footer-social">
                <a href="#" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M247.39,68.94A8,8,0,0,0,240,64H209.57A48.66,48.66,0,0,0,168.1,40a46.91,46.91,0,0,0-33.75,13.7A47.9,47.9,0,0,0,120,88v6.09C79.74,83.47,46.81,50.72,46.46,50.37a8,8,0,0,0-13.65,4.92c-4.31,47.79,9.57,79.77,22,98.18a110.93,110.93,0,0,0,21.88,24.2c-15.23,17.53-39.21,26.74-39.47,26.84a8,8,0,0,0-3.85,11.93c.75,1.12,3.75,5.05,11.08,8.72C53.51,229.7,65.48,232,80,232c70.67,0,129.72-54.42,135.75-124.44l29.91-29.9A8,8,0,0,0,247.39,68.94Zm-45,29.41a8,8,0,0,0-2.32,5.14C196,166.58,143.28,216,80,216c-10.56,0-18-1.4-23.22-3.08,11.51-6.25,27.56-17,37.88-32.48A8,8,0,0,0,92,169.08c-.47-.27-43.91-26.34-44-96,16,13,45.25,33.17,78.67,38.79A8,8,0,0,0,136,104V88a32,32,0,0,1,9.6-22.92A30.94,30.94,0,0,1,167.9,56c12.66.16,24.49,7.88,29.44,19.21A8,8,0,0,0,204.67,80h16Z" />
                  </svg>
                </a>
                <a href="#" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" />
                  </svg>
                </a>
                <a href="#" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z" />
                  </svg>
                </a>
              </div>
              <p className="footer-copyright">© 2023 Artisan. All rights reserved.</p>
            </footer>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;