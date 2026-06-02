import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-blog',
  imports: [CommonModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit, OnDestroy, AfterViewInit {
  showBanner = true;

  companyName = 'Opas Bizz Pvt Ltd';
  companyDescription =
    'International + Domestic agricultural trading with 6+ years of experience in wheat, rice, maize, sugar, jaggery, spices, turmeric and specialty commodities.';
  markets = ['Global', 'India'];

  stats = [
    { label: 'Years trading', value: '6+' },
    { label: 'Markets served', value: 'Global + India' },
    { label: 'Product lines', value: '12+' },
    { label: 'Trade focus', value: 'Grains, Sugar, Spices' }
  ];

  features = [
    {
      icon: '🌐',
      title: 'Market Reach',
      description: 'Global and domestic sourcing across wheat, rice, maize, spices, sugar, jaggery, and turmeric.'
    },
    {
      icon: '📈',
      title: 'Trade Intelligence',
      description: 'Real-time commodity insights, pricing signals, and risk management for fast decision-making.'
    },
    {
      icon: '🚚',
      title: 'Logistics Strength',
      description: 'Reliable transport, export clearance, and delivery coordination for international buyers.'
    },
    {
      icon: '🌾',
      title: 'Quality Sourcing',
      description: 'Farm-to-market traceability and rigorous quality checks for premium agri commodity supply.'
    },
    {
      icon: '🧾',
      title: 'Ethical Trade',
      description: 'Transparent pricing, responsible sourcing, and supplier accountability across the chain.'
    },
    {
      icon: '🤝',
      title: 'Business Partnerships',
      description: 'Trusted collaborations with growers, processors, and importers for long-term growth.'
    }
  ];

  blogs = [
    {
      title: 'Black Sea grain deal update',
      date: '10/04/2025',
      summary:
        'How shifting trade routes and logistics are shaping wheat and rice flows across global markets.',
      image: '/blog_img/blog_21.avif',
      tags: ['Wheat', 'Rice', 'Export']
    },
    {
      title: 'Global grain trade trends',
      date: '10/04/2025',
      summary:
        'A strategic roadmap for exporting, sourcing, and minimizing risk in an evolving grain market.',
      image: '/blog_img/blog_22.avif',
      tags: ['Maize', 'Shipping', 'Strategy']
    },
    {
      title: 'Global grain market entry',
      date: '10/04/2025',
      summary:
        'Practical guidance for businesses entering the international grain trade with wheat, rice, and spices.',
      image: '/blog_img/blog23.avif',
      tags: ['Market entry', 'Agritech', 'Growth']
    },
    {
      title: 'Climate change and grain trade',
      date: '10/04/2025',
      summary:
        'How weather volatility is reshaping supply, pricing, and sourcing decisions for global grain traders.',
      image: '/blog_img/blog24.avif',
      tags: ['Climate', 'Resilience', 'Food security']
    }
  ];

  showModal = false;
  selectedBlog: any = null;

  currentVideoIndex = 0;
  heroPlayer: any = null;
  heroIsPlaying = false;
  videoPlayers = new Map<number, any>();

  heroVideos = [
    { id: 'yxhzsb08xJ0', title: 'Opas Bizz Featured Video' },
    { id: 'TRsGPqyVA-c', title: 'Opas Bizz Video' },
    // { id: 'dQw4w9WgXcQ', title: 'Opas Bizz Trading Overview' },
    // { id: 'jNQXAC9IVRw', title: 'Grain Market Insights' },
    // { id: 'tYzMGcUty6s', title: 'Agricultural Supply Chain' },
    // { id: 'FZ-_TRw20V4', title: 'International Trade Strategy' },
    // { id: '7QBYxL6Dx2s', title: 'Sustainable Farming Practices' },
    // { id: 'M7lc1BCxL_U', title: 'Market Analysis 2025' },
    // { id: 'KaLxCiilHCI', title: 'Opas Bizz Success Stories' },
    // { id: 'xWWJ7QE7t4s', title: 'Commodity Trading Guide' },
    // { id: 'jNQXAC9IVRw', title: 'Global Markets Explained' }
  ];

  videos = [
    { id: 'yxhzsb08xJ0', title: 'Opas Bizz Featured Video' },
    { id: 'TRsGPqyVA-c', title: 'Opas Bizz Video' },
    // { id: 'tYzMGcUty6s', title: 'Agricultural Supply Chain' },
    // { id: 'FZ-_TRw20V4', title: 'International Trade Strategy' },
    // { id: '7QBYxL6Dx2s', title: 'Sustainable Farming Practices' },
    // { id: 'M7lc1BCxL_U', title: 'Market Analysis 2025' },
    // { id: 'KaLxCiilHCI', title: 'Opas Bizz Success Stories' },
    // { id: 'dQw4w9WgXcQ', title: 'Trading Tips & Tricks' }
  ];

  private autoPlayInterval: any;
  currentPlayingVideoIndex = -1;
  private intersectionObserver: IntersectionObserver | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  getVideoUrl(videoId: string): SafeResourceUrl {
    const url = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&modestbranding=1&rel=0&fs=1`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  private loadYouTubeAPI(): void {
    const win = window as any;
    if (win.YT && win.YT.Player) {
      this.createHeroPlayer();
      return;
    }

    win.onYouTubeIframeAPIReady = () => this.createHeroPlayer();
    if (!document.getElementById('youtube-api')) {
      const tag = document.createElement('script');
      tag.id = 'youtube-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
    }
  }

  private createHeroPlayer(): void {
    const win = window as any;
    if (!win.YT || !win.YT.Player) {
      return;
    }

    this.heroPlayer = new win.YT.Player('hero-player', {
      height: '100%',
      width: '100%',
      videoId: this.heroVideos[this.currentVideoIndex].id,
      playerVars: {
        controls: 1,
        modestbranding: 1,
        rel: 0,
        fs: 1,
        enablejsapi: 1,
        origin: window.location.origin
      },
      events: {
        onReady: (event: any) => this.onHeroPlayerReady(event),
        onStateChange: (event: any) => this.onHeroPlayerStateChange(event)
      }
    });
  }

  private onHeroPlayerReady(event: any): void {
    // Don't auto-play here, let intersection observer handle it
    this.heroIsPlaying = false;
  }

  private onHeroPlayerStateChange(event: any): void {
    const YT = (window as any).YT;
    if (!YT) {
      return;
    }

    if (event.data === YT.PlayerState.PLAYING) {
      this.heroIsPlaying = true;
    } else if (event.data === YT.PlayerState.ENDED || event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.CUED) {
      this.heroIsPlaying = false;
    }
  }

  playVideo(index: number): void {
    if (this.currentPlayingVideoIndex === index) {
      const currentPlayer = this.videoPlayers.get(index);
      if (currentPlayer && currentPlayer.seekTo) {
        currentPlayer.seekTo(0);
        currentPlayer.playVideo();
      }
      return;
    }

    if (this.currentPlayingVideoIndex !== -1) {
      this.pauseVideo(this.currentPlayingVideoIndex);
    }

    this.currentPlayingVideoIndex = index;
    setTimeout(() => this.initializeCardPlayer(index), 0);
  }

  stopVideo(): void {
    if (this.currentPlayingVideoIndex !== -1) {
      this.pauseVideo(this.currentPlayingVideoIndex);
    }
    this.currentPlayingVideoIndex = -1;
  }

  private pauseVideo(index: number): void {
    const player = this.videoPlayers.get(index);
    if (player && player.pauseVideo) {
      player.pauseVideo();
    }
  }

  private initializeCardPlayer(index: number): void {
    const win = window as any;
    if (!win.YT || !win.YT.Player) {
      return;
    }

    if (this.videoPlayers.has(index)) {
      const existingPlayer = this.videoPlayers.get(index);
      if (existingPlayer && existingPlayer.playVideo) {
        existingPlayer.playVideo();
      }
      return;
    }

    const elementId = `video-player-${index}`;
    const container = document.getElementById(elementId);
    if (!container) {
      return;
    }

    const player = new win.YT.Player(elementId, {
      height: '100%',
      width: '100%',
      videoId: this.videos[index].id,
      playerVars: {
        controls: 1,
        modestbranding: 1,
        rel: 0,
        fs: 1,
        enablejsapi: 1,
        origin: window.location.origin
      },
      events: {
        onStateChange: (event: any) => this.onCardPlayerStateChange(index, event)
      }
    });

    this.videoPlayers.set(index, player);
  }

  private onCardPlayerStateChange(index: number, event: any): void {
    const YT = (window as any).YT;
    if (!YT) {
      return;
    }

    if (event.data === YT.PlayerState.ENDED) {
      if (this.currentPlayingVideoIndex === index) {
        this.currentPlayingVideoIndex = -1;
      }
    }
  }

  closeBanner(): void {
    this.showBanner = false;
  }

  openBlogModal(blog: any): void {
    this.selectedBlog = blog;
    this.showModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedBlog = null;
    document.body.style.overflow = 'auto';
  }

  nextVideo(): void {
    this.currentVideoIndex = (this.currentVideoIndex + 1) % this.heroVideos.length;
    if (this.heroPlayer && this.heroPlayer.loadVideoById) {
      this.heroPlayer.loadVideoById(this.heroVideos[this.currentVideoIndex].id);
    }
    // Don't auto-play, let user control
    this.heroIsPlaying = false;
  }

  previousVideo(): void {
    this.currentVideoIndex = (this.currentVideoIndex - 1 + this.heroVideos.length) % this.heroVideos.length;
    if (this.heroPlayer && this.heroPlayer.loadVideoById) {
      this.heroPlayer.loadVideoById(this.heroVideos[this.currentVideoIndex].id);
    }
    // Don't auto-play, let user control
    this.heroIsPlaying = false;
  }

  private setupIntersectionObserver(): void {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Hero section is visible - don't auto-play, let user control
            // Only resume if video was already playing and got paused by scrolling
          } else {
            // Hero section is not visible, pause video if playing
            if (this.heroPlayer && this.heroIsPlaying) {
              this.heroPlayer.pauseVideo();
            }
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of the hero section is visible
        rootMargin: '0px 0px -100px 0px' // Adjust trigger area
      }
    );

    this.intersectionObserver.observe(heroSection);
  }

  scrollToVideos(): void {
    const element = document.getElementById('videos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  ngOnInit(): void {
    // Removed auto-play functionality
  }

  ngAfterViewInit(): void {
    this.loadYouTubeAPI();
    this.setupIntersectionObserver();
  }

  ngOnDestroy(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
  }
}

