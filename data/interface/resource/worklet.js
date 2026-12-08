class soundmeter extends AudioWorkletProcessor {
  constructor() {
    super();
    this.sum = 0;
    this.count = 0;
    this.volume = 0.001;
    this.port.target = this;
    this.port.onmessage = function (e) {
      if (e.data.ping) {
        /*
          one RMS per ping: samples of the whole interval since the
          previous ping are accumulated in process(), then reset here
        */
        if (this.target.count) {
          const rms = Math.sqrt(this.target.sum / this.target.count);
          this.target.volume = rms > 0.001 ? rms : 0.001;
          this.target.volume = this.target.volume < 1000 ? this.target.volume : 1000;
          this.target.sum = 0;
          this.target.count = 0;
        }
        this.postMessage({
          "volume": this.target.volume * 1000
        });
      }
    };
  }
  //
  process(inputs, outputs, parameters) {
    var channels = inputs.length ? inputs[0] : [];
    //
    if (channels.length) {
      for (var channel of channels) {
        for (var i = 0; i < channel.length; i++) this.sum += channel[i] * channel[i];
        this.count += channel.length;
      }
    }
    //
    return true;
  }
};

registerProcessor("soundmeter", soundmeter);
