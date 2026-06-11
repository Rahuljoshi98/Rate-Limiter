import CrudRepository from "./crud-repository.js";
import Plan from "../models/plan.js";

class PlanRepository extends CrudRepository {
  constructor() {
    super(Plan);
  }
}

export default PlanRepository;
