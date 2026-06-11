class ApiFeatures {
  constructor(queryString, query) {
    this.queryString = queryString;
    this.query = query;
  }

  filter() {
    const queryObj = { ...this.queryString };
    ["limit", "sort", "page", "fields"].forEach((el) => {
      if (queryObj[el]) {
        delete queryObj[el];
      }
    });

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(lte|lt|gte|gt)\b/g, (match) => `$${match}`);
    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(",").join(" ");
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select("-__v");
    }
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sort = this.queryString.sort.split(",").join(" ");
      this.query = this.query.sort(sort);
    } else {
      this.query = this.query.sort("createAt");
    }
    return this;
  }

  paginate() {
    if (this.queryString.page) {
      const page = this.queryString.page || 1;
      const limit = this.queryString.limit || 20;
      const skip = (page - 1) * limit;
      this.query = this.query.skip(skip).limit(limit);
    }
    return this;
  }
}

module.exports = ApiFeatures;
