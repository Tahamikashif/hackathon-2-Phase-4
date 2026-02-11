import React, { useState } from 'react';
import Link from 'next/link';

const HeroSection = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const serifFont = "'Georgia', 'Times New Roman', serif";

  return (
    <div className="text-center mb-16">
      <div className="inline-block px-4 py-1.5 bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-700 rounded-full text-sm font-medium mb-6">
        <span className="flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          AI-Powered Productivity Suite
        </span>
      </div>

      <h1
        className="text-4xl md:text-5xl text-slate-900 mb-6 leading-tight font-light tracking-wide"
        style={{ fontFamily: serifFont }}
      >
        <span className="block">Transform Your Productivity with</span>
        <span
          className="block bg-gradient-to-r from-indigo-600 to-blue-700 bg-clip-text text-transparent mt-2 font-normal"
          style={{ fontFamily: serifFont }}
        >
          AI-Powered Task Management
        </span>
      </h1>

      <p
        className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-light"
        style={{ fontFamily: serifFont }}
      >
        The ultimate SaaS solution for teams looking to streamline their workflow.
        Our AI assistant understands natural language commands to create, manage,
        and track your tasks effortlessly.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
        <button
          className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-indigo-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl font-medium text-lg"
          style={{ fontFamily: serifFont }}
        >
          <Link href="#chat-section">
            Start Free 14-Day Trial
          </Link>
        </button>

        <button
          onClick={() => setIsVideoModalOpen(true)}
          className="border border-slate-300 text-slate-700 px-8 py-4 rounded-xl hover:border-indigo-500 hover:text-indigo-600 transition-all duration-300 font-medium text-lg flex items-center justify-center"
          style={{ fontFamily: serifFont }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
            />
          </svg>
          Watch Demo
        </button>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-center items-center text-slate-500 text-sm">
        <div className="flex items-center mb-2 sm:mb-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-green-500 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>No credit card required</span>
        </div>

        <span className="hidden sm:inline mx-3">•</span>

        <div className="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-green-500 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>Cancel anytime</span>
        </div>
      </div>

      {/* Professional SAAS Demo Modal with Scroll Indicators */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute -top-4 -right-4 bg-white rounded-full shadow-lg text-gray-800 text-2xl z-20 hover:bg-gray-100 transition-colors w-10 h-10 flex items-center justify-center"
              aria-label="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh]">
              <div className="bg-gradient-to-r from-indigo-600 to-blue-700 px-6 py-4">
                <h3 className="text-xl font-bold text-white" style={{ fontFamily: serifFont }}>
                  TaskBot AI Demo
                </h3>
              </div>
              <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-slate-900 to-black relative rounded-xl overflow-hidden shadow-2xl">
                <video
                  id="demo-video-player"
                  src="/TaskBot-demo.mp4"
                  autoPlay
                  className="w-full h-auto object-cover"
                  onClick={(e) => {
                    const video = e.target;
                    if (video.paused) {
                      video.play();
                    } else {
                      video.pause();
                    }
                  }}
                  onMouseEnter={(e) => {
                    // Show the progress line when hovering
                    const progressLine = document.getElementById('progress-line');
                    if (progressLine) {
                      progressLine.style.opacity = '1';
                    }
                  }}
                  onMouseLeave={(e) => {
                    // Hide the progress line when not hovering
                    const progressLine = document.getElementById('progress-line');
                    if (progressLine) {
                      progressLine.style.opacity = '0';
                    }
                  }}
                  onError={(e) => {
                    console.error("Video failed to load:", e);
                    // Show fallback content when video fails to load
                    const videoElement = e.target;
                    const fallbackElement = videoElement.nextElementSibling;
                    if (fallbackElement) {
                      fallbackElement.style.display = 'block';
                    }
                  }}
                  onLoadedMetadata={(e) => {
                    // Check if video has valid duration, if not show fallback
                    if (e.target.duration === 0 || isNaN(e.target.duration)) {
                      const videoElement = e.target;
                      const fallbackElement = videoElement.nextElementSibling;
                      if (fallbackElement) {
                        fallbackElement.style.display = 'block';
                      }
                    }
                    // Set playback rate to 1.5x
                    e.target.playbackRate = 1.5;
                  }}
                  onPlay={(e) => {
                    // Ensure playback rate is 1.5x when video starts playing
                    e.target.playbackRate = 1.5;
                  }}
                  onTimeUpdate={(e) => {
                    // Update the progress line position
                    const video = e.target;
                    const progressLine = document.getElementById('progress-line');
                    if (progressLine) {
                      const progress = (video.currentTime / video.duration) * 100;
                      progressLine.style.left = `${progress}%`;
                    }
                  }}
                >
                  Your browser does not support the video tag.
                </video>

                {/* Progress line that appears on hover */}
                <div
                  id="progress-line"
                  className="absolute top-0 left-0 w-0.5 h-full bg-indigo-500 opacity-0 transition-opacity duration-300 z-10"
                  style={{ pointerEvents: 'none' }}
                >
                  <div className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-indigo-500 rounded-full"></div>
                </div>
                {/* Fallback content that shows when video is empty or invalid */}
                <div id="demo-fallback" className="absolute inset-0 bg-gradient-to-br from-slate-900 to-black p-6 flex items-center justify-center opacity-100" style={{ display: 'none' }}>
                  <div className="text-center">
                    <div className="mx-auto bg-gray-800 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <p className="text-slate-300 mb-2 font-medium" style={{ fontFamily: serifFont }}>
                      Video could not be loaded
                    </p>
                    <p className="text-slate-400 text-sm" style={{ fontFamily: serifFont }}>
                      Please ensure the video file exists and is accessible
                    </p>
                  </div>
                </div>

                {/* Custom Video Controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent backdrop-blur-sm p-5 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        id="play-pause-btn"
                        className="hover:text-indigo-400 focus:outline-none transition-colors"
                        onClick={() => {
                          const video = document.getElementById('demo-video-player');
                          if (video.paused) {
                            video.play();
                          } else {
                            video.pause();
                          }
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path id="play-icon" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path id="pause-icon" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6" className="hidden" />
                        </svg>
                      </button>

                      <button
                        className="hover:text-indigo-400 focus:outline-none transition-colors"
                        onClick={() => {
                          const video = document.getElementById('demo-video-player');
                          video.currentTime -= 10; // Rewind 10 seconds
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                        </svg>
                      </button>

                      <button
                        className="hover:text-indigo-400 focus:outline-none transition-colors"
                        onClick={() => {
                          const video = document.getElementById('demo-video-player');
                          video.currentTime += 10; // Forward 10 seconds
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </button>

                      <div className="ml-4 flex items-center">
                        <span id="current-time" className="text-sm font-mono bg-black/30 px-2 py-1 rounded">0:00</span>
                        <span className="mx-2 text-slate-400">/</span>
                        <span id="duration" className="text-sm font-mono bg-black/30 px-2 py-1 rounded">0:00</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs text-slate-300">DEMO</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    id="progress-bar"
                    min="0"
                    max="100"
                    defaultValue="0"
                    className="w-full h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer mt-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-md"
                    onChange={(e) => {
                      const video = document.getElementById('demo-video-player');
                      const progress = e.target.value;
                      video.currentTime = (progress / 100) * video.duration;
                    }}
                  />
                </div>

                {/* Branding overlay */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-indigo-600 to-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  TASKBOT AI
                </div>
              </div>

              {/* Script to update video controls */}
              <script dangerouslySetInnerHTML={{
                __html: `
                  (function() {
                    const video = document.getElementById('demo-video-player');
                    const playPauseBtn = document.getElementById('play-pause-btn');
                    const playIcon = document.querySelector('#play-icon');
                    const pauseIcon = document.querySelector('#pause-icon');
                    const currentTimeSpan = document.getElementById('current-time');
                    const durationSpan = document.getElementById('duration');
                    const progressBar = document.getElementById('progress-bar');

                    if (video) {
                      // Update play/pause icons
                      video.addEventListener('play', function() {
                        playIcon.classList.add('hidden');
                        pauseIcon.classList.remove('hidden');
                      });

                      video.addEventListener('pause', function() {
                        playIcon.classList.remove('hidden');
                        pauseIcon.classList.add('hidden');
                      });

                      // Update time and progress bar
                      video.addEventListener('timeupdate', function() {
                        const currentTime = formatTime(video.currentTime);
                        const duration = formatTime(video.duration);

                        currentTimeSpan.textContent = currentTime;
                        durationSpan.textContent = duration;

                        const progress = (video.currentTime / video.duration) * 100;
                        progressBar.value = isNaN(progress) ? 0 : progress;

                        // Update the progress line position
                        const progressLine = document.getElementById('progress-line');
                        if (progressLine) {
                          progressLine.style.left = \`\${progress}%\`;
                        }
                      });

                      // Toggle play/pause when clicking the video
                      video.addEventListener('click', function() {
                        if (video.paused) {
                          video.play();
                        } else {
                          video.pause();
                        }
                      });

                      // Format time in MM:SS
                      function formatTime(seconds) {
                        if (isNaN(seconds)) return '0:00';

                        const mins = Math.floor(seconds / 60);
                        const secs = Math.floor(seconds % 60);
                        return \`\${mins}:\${secs < 10 ? '0' : ''}\${secs}\`;
                      }
                    }
                  })();
                `
              }} />
              
              {/* Scroll Indicator */}
              <div className="flex justify-center py-2 bg-white">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;