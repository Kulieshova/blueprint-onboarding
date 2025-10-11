'use client';

import { FiHeart as HeartIcon } from 'react-icons/fi';
import { GoPaperAirplane as ShareIcon } from 'react-icons/go';
import { IoArrowBack as BackIcon } from 'react-icons/io5';
import { LuUserCircle as ProfileIcon } from 'react-icons/lu';
import styles from './styles.module.css';
import '../assets/global.css';
import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [showDetailedView, setShowDetailedView] = useState(false);
  if (showDetailedView) {
    return (
      <main className={styles.main}>
        <div className={styles.content}>
          {/* Detailed View Header */}
          <div className={styles.detailedHeader}>
            <button
              className={styles.backButton}
              onClick={() => setShowDetailedView(false)}
            >
              <BackIcon size={20} />
            </button>
            <div className={styles.detailedHeaderCenter}>
              <Image
                src="/images/bp-logo.png"
                alt="Blueprint logo"
                width={24}
                height={24}
                className={styles.logoImage}
                priority
              />
              <span className={styles.brandText}>
                <span className={styles.brandTextBlue}>blueprint</span>{' '}
                <span className={styles.brandTextBlack}>blog</span>
              </span>
            </div>
          </div>

          {/* Detailed Post */}
          <div className={styles.detailedPost}>
            <div className={styles.postHeader}>
              <div className={styles.profileIcon}>
                <ProfileIcon size={16} />
              </div>
              <div className={styles.userInfo}>
                <p className={styles.username}>rbeggs</p>
                <p className={styles.date}>September 19</p>
              </div>
            </div>
            <div className={styles.postContent}>
              In response to the growing homelessness crisis in San Francisco, a
              local nonprofit organization, Code Tenderloin, has launched a
              comprehensive initiative aimed at providing long-term solutions
              for individuals experiencing homelessness. The organization,
              founded in 2015, is dedicated to addressing both immediate needs
              and underlying causes of homelessness through a combination of
              shelter services, job training programs, and mental health
              support. Read more online:{' '}
              <a
                href="https://www.codetenderloin.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://www.codetenderloin.org/
              </a>
            </div>
            <img
              src="https://cdn.britannica.com/51/178051-050-3B786A55/San-Francisco.jpg"
              alt="San Francisco street scene"
              className={styles.postImage}
            />

            {/* Interaction Bar */}
            <div className={styles.interactionBar}>
              <div className={styles.likeSection}>
                <HeartIcon size={20} />
                <span className={styles.likeCount}>256 Likes</span>
              </div>
              <ShareIcon size={20} />
            </div>

            {/* Comments Section */}
            <div className={styles.commentsSection}>
              <div className={styles.comment}>
                <div className={styles.postHeader}>
                  <div className={styles.profileIcon}>
                    <ProfileIcon size={16} />
                  </div>
                  <div className={styles.userInfo}>
                    <p className={styles.username}>daviddd</p>
                    <p className={styles.date}>September 20</p>
                  </div>
                </div>
                <div className={styles.commentText}>
                  This organization is doing amazing work tackling the complex
                  root causes of the issue.
                </div>
              </div>

              <div className={styles.comment}>
                <div className={styles.postHeader}>
                  <div className={styles.profileIcon}>
                    <ProfileIcon size={16} />
                  </div>
                  <div className={styles.userInfo}>
                    <p className={styles.username}>vppraggie</p>
                    <p className={styles.date}>September 21</p>
                  </div>
                </div>
                <div className={styles.commentText}>Thanks for sharing!</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <div className={styles.content}>
        {/* Header */}
        <div className={styles.header}>
          <Image
            src="/images/bp-logo.png"
            alt="Blueprint logo"
            width={24}
            height={24}
            className={styles.logoImage}
            priority
          />
          <span className={styles.brandText}>
            <span className={styles.brandTextBlue}>blueprint</span>{' '}
            <span className={styles.brandTextBlack}>blog</span>
          </span>
        </div>

        {/* First Post */}
        <div className={styles.post}>
          <div className={styles.postHeader}>
            <div className={styles.profileIcon}>
              <ProfileIcon size={16} />
            </div>
            <div className={styles.userInfo}>
              <p className={styles.username}>rbeggs</p>
              <p className={styles.date}>September 19</p>
            </div>
          </div>
          <div className={styles.postContent}>
            In response to the growing homelessness crisis in San Francisco, a
            local nonprofit organization, Code Tenderloin, has launched a
            comprehensive initiative aimed at providing long-term solutions for
            individuals experiencing homelessness. The organization, founded in
            2015, is dedicated to addressing both immediate needs and underlying
            causes of homelessness through a combination of shelter services,
            job training programs, and mental health support. Read more online:{' '}
            <a
              href="https://www.codetenderloin.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://www.codetenderloin.org/
            </a>
          </div>
          <img
            src="https://cdn.britannica.com/51/178051-050-3B786A55/San-Francisco.jpg"
            alt="San Francisco street scene"
            className={styles.postImage}
          />
          <button
            className={styles.actionLink}
            onClick={() => setShowDetailedView(true)}
          >
            View Activity
          </button>
        </div>

        {/* Second Post */}
        <div className={styles.post}>
          <div className={styles.postHeader}>
            <div className={styles.profileIcon}>
              <ProfileIcon size={16} />
            </div>
            <div className={styles.userInfo}>
              <p className={styles.username}>daviddd</p>
              <p className={styles.date}>September 16</p>
            </div>
          </div>
          <div className={styles.postContent}>
            Together, We Can Make a Difference: Every small action counts.{' '}
            <span className={styles.hashtags}>
              #CommunityAction #FoodJustice
            </span>
          </div>
          <button
            className={styles.actionLink}
            onClick={() => setShowDetailedView(true)}
          >
            View Activity
          </button>
        </div>
      </div>
    </main>
  );
}
