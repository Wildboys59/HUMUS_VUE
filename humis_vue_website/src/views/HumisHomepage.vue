<script setup>

</script>

<template>
  <div class="container">

    <header>
      <img src="@/assets/files/historyHome.gif" alt="U of U History Department logo"/>
      <img src="@/assets/files/histHomepic.jpg" alt="Shelf of books"/>
    </header>

    <section class="middle">
      <nav>
        <a href="#">Campus directory</a>
        <a href="#">Department calendar</a>
        <a href="contact-us.html">Contact us</a>

        <a href="#">
          <img src="@/assets/files/u_small.gif" alt="U of U Logo"/>
        </a>
      </nav>

      <nav class="drop-down-menu">
        <label for="major-navigation">
          <select name="major-navigation" id="major-navigation">
            <option value="about-us.html">About us</option>
            <option value="faculty-&-staff.html">Faculty &amp; staff</option>
            <option value="Undergradute-Students.html">Undergraduate students</option>
            <option value="#">Graduate students</option>
            <option value="Courses-&-Syllabi.html">Courses &amp; syllabi</option>
            <option value="#">News &amp; announcements</option>
            <option value="#">Friends &amp; alumni</option>
            <option value="contact-us.html">Contact us</option>
          </select>
        </label>
      </nav>

      <div class="green-box">
        <aside class="left-side">
          <nav class="left-nav">
            <a href="about-us.html">About us</a>
            <a href="faculty-&-staff.html">Faculty &amp; staff</a>
            <a href="Undergradute-Students.html">Undergraduate students</a>
            <a href="#">Graduate students</a>
            <a href="Courses-&-Syllabi.html">Courses &amp; syllabi</a>
            <a href="index.html">News &amp; announcements</a>
            <a href="#">Friends &amp; alumni</a>
            <a href="contact-us.html">Contact us</a>
          </nav>

          <nav class="login-links">
            <img src="@/assets/files/login-cis.gif" alt="Log into CIS"/>
            <img src="@/assets/files/login-humis.gif" alt="Log into HUMIS"/>
          </nav>
        </aside>

        <main>
          <img src="@/assets/files/women_w_pottery.jpg" alt="Women w pottery"/>

          <h1>NEWS & ANNOUNCEMENTS</h1>

          <hr>

          <p>
            <strong>The History of Women in Mexico &amp; Gender in Mexico:</strong> is a profound narrative of resilience, transformation, and leadership
            that spans from the pre-Columbian era to the modern day. In Mesoamerican civilizations like the Maya
            and Aztecs, women held vital, dual roles as spiritual guardians, healers, and economic contributors,
            even as they navigated strictly defined gender structures. The Spanish conquest in 1519 radically
            disrupted these traditions, imposing patriarchal colonial laws and Catholic structures that
            restricted women's autonomy. Yet, figures like Sor Juana Inés de la Cruz emerged during this time,
            defying social limitations to become one of the greatest scholars and poets of the Spanish Golden
            Age, laying early intellectual foundations for women’s rights.</p>

          <h3>>>MORE NEWS & ANNOUCEMENTS</h3>

        </main>

        <div style="clear: both;"></div>
      </div>

      <nav class="bottom">
        <a href="#">Disclaimer</a>
        <a href="#">Text only</a>
        <a href="#">Webmaster</a>
      </nav>
    </section>

    <footer>
      380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>

  </div>
</template>

<style scoped>
div.container { /* Container div */
  min-width: 390px;
  max-width: 780px;
  margin: 0 auto;
  background-color: #FFF;

  header {
    img {
      display: block;
      width: 100%;
    }
  }

  section.middle {
    min-height: 500px;
    padding: 10px;
    background-image: url('@/assets/files/uofu_medallion_rt.gif');
    background-repeat: no-repeat;
    background-position: bottom right;

    > nav {
      text-align: center;
      font-size: 10px;
      text-transform: uppercase;

      a {
        color: var(--black);
        border-right: 1px solid black;
        padding-right: 5px;
        margin-right: 5px;
        text-decoration: none;

        &:hover {
          text-decoration: underline;
        }

        img {
          vertical-align: middle;
        }

        &:last-of-type {
          border-right: none;
        }
      }

      &.drop-down-menu {
        border: 1px solid black;
        margin-top: 10px;

        select {
          width: 100%;
        }
      }

      &.bottom {
        text-transform: lowercase;
      }
    }
  }

  div.green-box {
    min-height: 400px;
    background-color: #C8CAAF;
    padding: 10px;
    margin: 10px 0 100px;
    border-radius: 10px;

    aside {
      &.left-side {
        display: none;
      }

      nav {
        &.login-links {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          margin-top: 350px;
          width: 200px;
        }
      }
    }
  }

  main {
    background-color: #FFF;
    padding: 10px;

    img {
      width: 100%;
    }

    h1 {
      font-size: 18px;
      text-transform: uppercase;
      color: #505A2F;
      font-weight: normal;
      margin: 10px;
      font-family: Arial, Helvetica, sans-serif;
    }

    hr {
      border: 0;
      border-top: 2px dashed #b42c36;
    }

    h3 {
      text-align: right;
      font-size: 14px;
      color: #b42c36;
      font-weight: normal;
    }

    p {
      font-family: Arial, Helvetica, sans-serif;
    }
  }

  footer {
    background-color: #676E3D;
    text-align: center;
    color: white;
    font-size: 10px;
    padding: 10px 0;
  }

  /* Tablet and up overrides */
  @media screen and (width >= 600px) {
    /* A breakpoint */
    section.middle {
      > nav { /* nav child */
        text-align: right; /* Override the mobile property */

        &.drop-down-menu {
          display: none;
        }
      }

      div.green-box {
        padding: 20px 30px;

        aside {
          &.left-side {
            display: block;
            float: left;
            width: 33%;

            nav {
              a {
                display: block;
                text-transform: uppercase;
                font-size: 10px;
                color: var(--black);
                border-bottom: 2px solid var(--engDeptGreen);
                text-decoration: none;
                padding: 10px 0 10px 10px;

                &:hover {
                  background-color: var(--engDeptGreen);
                  color: #fff;
                }
              }
            }
          }
        }

        main {
          float: right;
          width: 60%;
        }
      }
    }
  }
}

</style>