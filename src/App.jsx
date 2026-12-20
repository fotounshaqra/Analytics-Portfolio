          <textarea
            id="message"
            name="message"
            placeholder="Tell me more..."
            rows={5}
            required
          />
        </div>

        <button type="submit" className="contact-send">
          Send Message 
        </button>

       
      </form>
    </div>
  </Reveal>
</section>
      </main>

      <footer className="footer page-width">
        <a href="#home" className="brand">
          FOTOUN<span>.</span>
        </a>
        <p>© {new Date().getFullYear()} Fotoun Shaqra. All rights reserved.</p>
        <button className="replay-intro" type="button" onClick={replayIntro}>Replay intro</button>
        <a href="#home">Back to top ↑</a>
      </footer>
      </div>
    </>
  );
}

export default App;
